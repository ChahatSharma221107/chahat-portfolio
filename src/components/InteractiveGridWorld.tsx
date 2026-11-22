import React, { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, Footprints, Zap, Award } from 'lucide-react';
import { sound } from '../utils/sound';

export const InteractiveGridWorld: React.FC = () => {
  const COLS = 9;
  const ROWS = 6;

  // Grid coordinates
  const START = { x: 0, y: 0 };
  const GOAL = { x: 8, y: 5 };
  const HAZARDS = [
    { x: 3, y: 1 },
    { x: 3, y: 2 },
    { x: 3, y: 3 },
    { x: 6, y: 2 },
    { x: 6, y: 3 },
    { x: 6, y: 4 },
  ];

  const [agentPos, setAgentPos] = useState(START);
  const [totalReward, setTotalReward] = useState(0);
  const [steps, setSteps] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showValues, setShowValues] = useState(true);
  const [terminalReached, setTerminalReached] = useState(false);
  const [pathHistory, setPathHistory] = useState<Array<{ x: number; y: number }>>([START]);

  const isHazard = useCallback(
    (x: number, y: number) => HAZARDS.some((h) => h.x === x && h.y === y),
    [HAZARDS]
  );
  const isGoal = useCallback(
    (x: number, y: number) => x === GOAL.x && y === GOAL.y,
    [GOAL.x, GOAL.y]
  );

  // Take a step using simulated greedy policy directed toward goal while avoiding hazards
  const stepAgent = useCallback(() => {
    if (terminalReached) return;

    sound.playClick();

    setAgentPos((curr) => {
      // Possible actions: Right, Down, Up, Left
      const actions = [
        { dx: 1, dy: 0, name: 'RIGHT' },
        { dx: 0, dy: 1, name: 'DOWN' },
        { dx: 0, dy: -1, name: 'UP' },
        { dx: -1, dy: 0, name: 'LEFT' },
      ];

      // Score moves: prefer moves that decrease Manhattan distance to goal without hitting hazards
      const validMoves = actions
        .map((act) => {
          const nx = Math.max(0, Math.min(COLS - 1, curr.x + act.dx));
          const ny = Math.max(0, Math.min(ROWS - 1, curr.y + act.dy));
          const distToGoal = Math.abs(nx - GOAL.x) + Math.abs(ny - GOAL.y);
          const hazard = isHazard(nx, ny);
          let score = 100 - distToGoal * 5;
          if (hazard) score -= 80;
          return { nx, ny, score };
        })
        .sort((a, b) => b.score - a.score);

      // Epsilon-greedy exploration probability (small random noise)
      const chosen = Math.random() < 0.15 && validMoves.length > 1 ? validMoves[1] : validMoves[0];

      const newPos = { x: chosen.nx, y: chosen.ny };

      let stepReward = -1; // Standard step cost
      if (isGoal(newPos.x, newPos.y)) {
        stepReward = 100;
        setTerminalReached(true);
        setIsRunning(false);
        sound.playSuccess();
      } else if (isHazard(newPos.x, newPos.y)) {
        stepReward = -50;
      }

      setTotalReward((r) => r + stepReward);
      setSteps((s) => s + 1);
      setPathHistory((prev) => [...prev, newPos]);

      return newPos;
    });
  }, [terminalReached, COLS, ROWS, GOAL.x, GOAL.y, isHazard, isGoal]);

  // Automated execution loop
  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      stepAgent();
    }, 280);
    return () => clearInterval(timer);
  }, [isRunning, stepAgent]);

  const resetSimulation = () => {
    sound.playClick();
    setAgentPos(START);
    setTotalReward(0);
    setSteps(0);
    setIsRunning(false);
    setTerminalReached(false);
    setPathHistory([START]);
  };

  return (
    <div className="bg-dark-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 backdrop-blur-md">
      {/* Header and Telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-xs font-semibold tracking-wider text-cyan-300">
            SIMULATOR: 9 × 6 MARKOV DECISION PROCESS
          </span>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs text-slate-400">
          <div>
            Steps: <span className="text-white font-bold">{steps}</span>
          </div>
          <div>
            Return (G):{' '}
            <span
              className={`font-bold ${
                totalReward > 0 ? 'text-emerald-400' : totalReward < 0 ? 'text-rose-400' : 'text-slate-200'
              }`}
            >
              {totalReward > 0 ? `+${totalReward}` : totalReward}
            </span>
          </div>
          <div>
            γ: <span className="text-cyan-400">0.95</span> | ε:{' '}
            <span className="text-amber-400">{Math.max(0.05, 0.2 - steps * 0.01).toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Grid Canvas */}
      <div className="relative overflow-x-auto pb-2">
        <div
          className="grid grid-cols-9 gap-1.5 min-w-[420px] max-w-[680px] mx-auto p-2.5 rounded-lg bg-dark-950/80 border border-slate-800"
          style={{ gridTemplateRows: 'repeat(6, minmax(0, 1fr))' }}
        >
          {Array.from({ length: ROWS }).map((_, r) =>
            Array.from({ length: COLS }).map((_, c) => {
              const isCurrAgent = agentPos.x === c && agentPos.y === r;
              const isGoalCell = GOAL.x === c && GOAL.y === r;
              const isHazCell = isHazard(c, r);
              const isPath = pathHistory.some((p) => p.x === c && p.y === r);

              // Value estimate placeholder based on distance to goal
              const valueEst = isGoalCell
                ? '+100'
                : isHazCell
                ? '-50'
                : (90 - (Math.abs(c - GOAL.x) + Math.abs(r - GOAL.y)) * 7).toFixed(0);

              return (
                <div
                  key={`${r}-${c}`}
                  className={`relative aspect-square rounded flex flex-col items-center justify-center transition-all duration-200 text-[10px] font-mono select-none ${
                    isCurrAgent
                      ? 'bg-cyan-500/25 border-2 border-cyan-400 shadow-glow-cyan z-20 scale-105'
                      : isGoalCell
                      ? 'bg-emerald-500/20 border border-emerald-400/80 text-emerald-300'
                      : isHazCell
                      ? 'bg-rose-950/40 border border-rose-500/40 text-rose-400'
                      : isPath
                      ? 'bg-blue-950/30 border border-blue-500/30 text-blue-300/80'
                      : 'bg-dark-900/60 border border-slate-800/60 text-slate-500'
                  }`}
                >
                  {/* Goal label */}
                  {isGoalCell && !isCurrAgent && (
                    <span className="flex flex-col items-center text-emerald-400 font-bold">
                      <Award className="w-3.5 h-3.5 mb-0.5" />
                      GOAL
                    </span>
                  )}

                  {/* Hazard label */}
                  {isHazCell && !isCurrAgent && (
                    <span className="text-[9px] text-rose-400/90 font-semibold tracking-tighter">
                      HAZARD
                    </span>
                  )}

                  {/* Agent icon */}
                  {isCurrAgent && (
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-cyan-300 animate-pulse shadow-glow-cyan" />
                      <span className="text-[9px] font-bold text-cyan-200 mt-0.5">AGENT</span>
                    </div>
                  )}

                  {/* Q-Value or V(s) overlay */}
                  {showValues && !isCurrAgent && !isGoalCell && !isHazCell && (
                    <span className="text-[9px] opacity-40 font-mono">{valueEst}</span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-800/80">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            disabled={terminalReached}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
              terminalReached
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : isRunning
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30'
            }`}
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isRunning ? 'PAUSE POLICY' : 'RUN EPISODE'}
          </button>

          <button
            onClick={stepAgent}
            disabled={isRunning || terminalReached}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-dark-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 disabled:opacity-40 transition-all"
          >
            <Footprints className="w-3.5 h-3.5 text-cyan-400" />
            STEP (1x)
          </button>

          <button
            onClick={resetSimulation}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-dark-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            RESET
          </button>
        </div>

        <button
          onClick={() => setShowValues(!showValues)}
          className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors"
        >
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          {showValues ? 'HIDE V(s) ESTIMATES' : 'SHOW V(s) ESTIMATES'}
        </button>
      </div>

      {terminalReached && (
        <div className="mt-3 p-2.5 rounded bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center justify-between">
          <span>✓ TERMINAL STATE REACHED // OPTIMAL REWARD CONVERGED</span>
          <span className="text-[10px] text-emerald-400/80">TOTAL STEPS: {steps}</span>
        </div>
      )}
    </div>
  );
};
