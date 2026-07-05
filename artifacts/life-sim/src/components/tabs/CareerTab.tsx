import React from 'react';
import { useGame } from '../../lib/useGame';
import { Card, ActionButton } from '../ui/Shared';
import { JOBS } from '../../lib/constants';

export const CareerTab = () => {
  const { state, dispatch } = useGame();
  const { character, education, career } = state;

  const getAvailableJobs = () => {
    return JOBS.filter(job => {
      // If we already have this job, hide it from listings
      if (career.currentJob && career.currentJob.id === job.id) return false;
      return true;
    });
  };

  const isJobUnlocked = (job: any) => {
    if (job.requiredEducation === 'none') return true;
    if (job.requiredEducation === 'high' && (education.stage === 'none' && character.age >= 18 || education.stage === 'graduated')) return true;
    if (job.requiredEducation === 'university' && education.stage === 'graduated') return true;
    if (education.stage === 'graduated' && job.requiredEducation === education.subject) {
      if (job.yearsRequired) {
        // Need to check if they've been in a related job for X years. For simplicity, just check age offset from graduation.
        // Or simpler: they need to have worked ANY job for X years.
        return career.jobHistory.length > 0 && character.age > 22 + job.yearsRequired;
      }
      return true;
    }
    return false;
  };

  const availableJobs = getAvailableJobs();

  return (
    <div className="space-y-6 pb-24 animate-in slide-in-from-bottom-4 duration-300">
      {career.currentJob ? (
        <Card className="border-primary bg-primary/10">
          <h2 className="text-sm uppercase tracking-widest text-primary font-bold mb-2">Current Job</h2>
          <div className="flex items-center gap-4 mb-6">
            <div className="text-5xl">{career.currentJob.icon}</div>
            <div>
              <h1 className="text-2xl font-display font-bold">{career.currentJob.title}</h1>
              <p className="text-lg font-mono text-green-400">${career.currentJob.salary.toLocaleString()} / year</p>
              <p className="text-sm text-muted-foreground mt-1">{career.yearsAtJob} years at this job</p>
            </div>
          </div>
          
          <div className="space-y-3">
            {career.yearsAtJob >= 3 && (
              <ActionButton 
                icon="📈" 
                label="Ask for Promotion" 
                onClick={() => dispatch({ type: 'ASK_PROMOTION' })} 
              />
            )}
            <ActionButton 
              icon="🚪" 
              label="Quit Job" 
              variant="danger"
              onClick={() => dispatch({ type: 'QUIT_JOB' })} 
            />
          </div>
        </Card>
      ) : (
        <Card className="text-center py-8 border-dashed">
          <div className="text-4xl mb-4">🤷‍♂️</div>
          <h2 className="text-xl font-display font-bold mb-2">Unemployed</h2>
          <p className="text-muted-foreground">Find a job below to start earning money.</p>
        </Card>
      )}

      {character.age >= 16 && (
        <div>
          <h3 className="font-display font-bold text-lg mb-4">Job Listings</h3>
          <div className="space-y-3">
            {availableJobs.map(job => {
              const unlocked = isJobUnlocked(job);
              return (
                <div key={job.id} className={`p-4 rounded-xl border flex items-center justify-between transition-colors ${unlocked ? 'border-secondary-border bg-secondary' : 'border-white/5 bg-black/20 opacity-60 grayscale'}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{unlocked ? job.icon : '🔒'}</span>
                    <div>
                      <h4 className="font-bold">{job.title}</h4>
                      <p className="text-sm font-mono text-muted-foreground">${job.salary.toLocaleString()}/yr</p>
                    </div>
                  </div>
                  {unlocked ? (
                    <button 
                      onClick={() => dispatch({ type: 'APPLY_JOB', payload: { jobId: job.id } })}
                      className="px-4 py-2 bg-primary/20 text-primary font-bold rounded-lg hover:bg-primary/30 active:scale-95 transition-all"
                    >
                      Apply
                    </button>
                  ) : (
                    <span className="text-xs text-muted-foreground max-w-[100px] text-right">Requires {job.requiredEducation}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
