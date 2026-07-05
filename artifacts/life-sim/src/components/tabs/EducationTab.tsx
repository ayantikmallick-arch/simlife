import React, { useState } from 'react';
import { useGame } from '../../lib/useGame';
import { Card, ActionButton, Modal } from '../ui/Shared';
import { UNIVERSITY_MAJORS } from '../../lib/constants';

const gradeFromGpa = (gpa: number) => {
  if (gpa >= 3.7) return { letter: 'A', color: 'text-green-400' };
  if (gpa >= 3.3) return { letter: 'A−', color: 'text-green-400' };
  if (gpa >= 3.0) return { letter: 'B+', color: 'text-lime-400' };
  if (gpa >= 2.7) return { letter: 'B', color: 'text-lime-400' };
  if (gpa >= 2.3) return { letter: 'B−', color: 'text-yellow-400' };
  if (gpa >= 2.0) return { letter: 'C+', color: 'text-yellow-400' };
  if (gpa >= 1.7) return { letter: 'C', color: 'text-orange-400' };
  if (gpa >= 1.3) return { letter: 'C−', color: 'text-orange-400' };
  if (gpa >= 1.0) return { letter: 'D', color: 'text-red-400' };
  return { letter: 'F', color: 'text-red-500' };
};

const scorePercent = (score: number) => Math.round((score / 5) * 100);

export const EducationTab = () => {
  const { state, dispatch } = useGame();
  const { character, education, relationships } = state;
  const [showUniModal, setShowUniModal] = useState(false);
  const [selectedMajor, setSelectedMajor] = useState<any>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const handleApplyUni = (major: any) => {
    setSelectedMajor(major);
    setShowUniModal(false);
    setShowPaymentModal(true);
  };

  const handlePayment = (method: 'parents' | 'loan' | 'cash') => {
    let parentSuccess = false;
    if (method === 'parents') {
      const avgRelationship = relationships.parents.length > 0
        ? relationships.parents.reduce((sum, p) => sum + p.relationship, 0) / relationships.parents.length
        : 0;
      const chance = 0.2 + avgRelationship / 200;
      parentSuccess = Math.random() < chance;
    }
    dispatch({
      type: 'START_UNIVERSITY',
      payload: { subject: selectedMajor.id, paymentMethod: method, cost: selectedMajor.cost, parentSuccess },
    });
    setShowPaymentModal(false);
  };

  const canStudy = (education.stage === 'high' || education.stage === 'university') && !education.studiedThisYear;
  const grade = gradeFromGpa(character.gpa);

  const stageLabel = () => {
    if (education.stage === 'none' && character.age < 5) return 'Too Young for School';
    if (education.stage === 'none' && character.age >= 5 && character.age < 18) return 'Not in School';
    if (education.stage === 'none' && character.age >= 18) return 'High School Graduate';
    if (education.stage === 'elementary') return 'Elementary School';
    if (education.stage === 'middle') return 'Middle School';
    if (education.stage === 'high') return 'High School';
    if (education.stage === 'university') return `University — ${education.subject}`;
    if (education.stage === 'graduated') return `Degree in ${education.subject}`;
    return '';
  };

  const stageIcon = () => {
    if (education.stage === 'none' && character.age < 5) return '👶';
    if (education.stage === 'elementary') return '🎒';
    if (education.stage === 'middle') return '🏫';
    if (education.stage === 'high') return '📚';
    if (education.stage === 'university') return '🏛️';
    if (education.stage === 'graduated') return '📜';
    return '🎓';
  };

  return (
    <div className="space-y-5 pb-24 animate-in slide-in-from-bottom-4 duration-300">

      {/* Status card */}
      <Card className="text-center py-6">
        <div className="text-4xl mb-3">{stageIcon()}</div>
        <h1 className="text-xl font-display font-bold mb-1">{stageLabel()}</h1>

        {(education.stage === 'high' || education.stage === 'university' || education.stage === 'graduated') && (
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="text-center">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">GPA</div>
              <div className="text-2xl font-bold text-primary">{character.gpa.toFixed(2)}</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Grade</div>
              <div className={`text-2xl font-bold ${grade.color}`}>{grade.letter}</div>
            </div>
            {education.stage === 'university' && (
              <>
                <div className="w-px h-10 bg-border" />
                <div className="text-center">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Year</div>
                  <div className="text-2xl font-bold text-amber-400">
                    {education.yearsCompleted + 1}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </Card>

      {/* Last exam result */}
      {education.lastExamScore !== undefined && (
        <Card className={`border ${education.lastExamPassed ? 'border-green-500/40 bg-green-500/10' : 'border-red-500/40 bg-red-500/10'}`}>
          <div className="flex items-center gap-3">
            <div className="text-3xl">{education.lastExamPassed ? '✅' : '❌'}</div>
            <div>
              <div className={`font-bold ${education.lastExamPassed ? 'text-green-400' : 'text-red-400'}`}>
                Last Exam: {education.lastExamPassed ? 'Passed' : 'Failed'}
              </div>
              <div className="text-sm text-muted-foreground">
                Score: {education.lastExamScore}/5 ({scorePercent(education.lastExamScore)}%)
                {!education.lastExamPassed && ' — need ≥50% to pass'}
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Loan card */}
      {education.loan && (
        <Card className="border-destructive/50 bg-destructive/10">
          <h3 className="font-bold text-destructive mb-1 flex items-center gap-2">
            <span>🏦</span> Student Loan Debt
          </h3>
          <p className="text-2xl font-bold">${Math.round(education.loan.amount).toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {(education.loan.interestRate * 100).toFixed(1)}% interest — auto-paying each year
          </p>
        </Card>
      )}

      {/* STUDY BUTTON — the main action */}
      {(education.stage === 'high' || education.stage === 'university') && (
        <div className="space-y-3">
          {canStudy ? (
            <ActionButton
              icon="📖"
              label={education.stage === 'high' ? 'Study for School' : 'Study for University'}
              onClick={() => dispatch({ type: 'STUDY' })}
            />
          ) : (
            <div className="w-full p-4 rounded-xl border border-green-500/30 bg-green-500/10 text-center">
              <span className="text-green-400 font-bold text-sm">✅ Studied this year — advance to next year for more</span>
            </div>
          )}

          <div className="text-xs text-muted-foreground text-center px-4">
            Score ≥ 50% (3 of 5) to pass and boost GPA. Skip studying and your grades will slip.
          </div>
        </div>
      )}

      {/* Apply to university */}
      {education.stage === 'none' && character.age >= 18 && (
        <ActionButton
          icon="🏛️"
          label="Apply to University"
          onClick={() => setShowUniModal(true)}
        />
      )}

      {/* Elementary / Middle info */}
      {(education.stage === 'elementary' || education.stage === 'middle') && (
        <Card className="text-center py-4 text-muted-foreground text-sm">
          <p>Enjoy being a kid — exams start in high school.</p>
        </Card>
      )}

      {/* University Selection Modal */}
      <Modal isOpen={showUniModal} onClose={() => setShowUniModal(false)} title="Choose Your Major">
        <div className="space-y-2">
          {UNIVERSITY_MAJORS.map(major => (
            <button
              key={major.id}
              onClick={() => handleApplyUni(major)}
              className="flex items-center justify-between w-full p-4 rounded-xl border border-secondary-border bg-secondary hover:bg-secondary/80 text-left transition-colors active:scale-95"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{major.icon}</span>
                <span className="font-bold">{major.name}</span>
              </div>
              <div className="text-xs font-mono text-muted-foreground text-right">
                <div>${major.cost.toLocaleString()}/yr</div>
                <div>{major.years} yrs</div>
              </div>
            </button>
          ))}
        </div>
      </Modal>

      {/* Payment Modal */}
      <Modal isOpen={showPaymentModal} onClose={() => setShowPaymentModal(false)} title={`Pay for ${selectedMajor?.name}`}>
        <p className="mb-5 text-center text-muted-foreground text-sm">
          Tuition: <strong className="text-white">${selectedMajor?.cost.toLocaleString()}</strong>/year for{' '}
          <strong className="text-white">{selectedMajor?.years} years</strong>. How will you pay?
        </p>
        <div className="space-y-3">
          <ActionButton
            icon="🙏"
            label="Ask Parents to Cover Tuition"
            variant="secondary"
            onClick={() => handlePayment('parents')}
          />
          <ActionButton
            icon="🏦"
            label="Get Student Loan (20–40% interest)"
            variant="secondary"
            onClick={() => handlePayment('loan')}
          />
          <ActionButton
            icon="💵"
            label={`Pay Out of Pocket ($${selectedMajor?.cost.toLocaleString()})`}
            variant="secondary"
            disabled={character.money < (selectedMajor?.cost || 0)}
            onClick={() => handlePayment('cash')}
          />
          <ActionButton
            icon="❌"
            label="Close Menu"
            variant="danger"
            onClick={() => setShowPaymentModal(false)}
          />
        </div>
      </Modal>
    </div>
  );
};
