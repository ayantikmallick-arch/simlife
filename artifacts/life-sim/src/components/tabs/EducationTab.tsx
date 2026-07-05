import React, { useState } from 'react';
import { useGame } from '../../lib/useGame';
import { Card, ActionButton, Modal } from '../ui/Shared';
import { UNIVERSITY_MAJORS } from '../../lib/constants';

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
      const chance = 0.2 + (avgRelationship / 200); // 20% to 70% chance
      parentSuccess = Math.random() < chance;
    }

    dispatch({ 
      type: 'START_UNIVERSITY', 
      payload: { 
        subject: selectedMajor.id, 
        paymentMethod: method, 
        cost: selectedMajor.cost,
        parentSuccess
      } 
    });
    setShowPaymentModal(false);
  };

  return (
    <div className="space-y-6 pb-24 animate-in slide-in-from-bottom-4 duration-300">
      <Card className="text-center py-8">
        <h2 className="text-sm uppercase tracking-widest text-muted-foreground font-bold mb-2">Current Education</h2>
        <div className="text-4xl mb-4">
          {education.stage === 'none' && character.age < 5 && '👶'}
          {education.stage === 'none' && character.age >= 18 && '🎓'}
          {education.stage === 'elementary' && '🎒'}
          {education.stage === 'middle' && '🏫'}
          {education.stage === 'high' && '📚'}
          {education.stage === 'university' && '🏛️'}
          {education.stage === 'graduated' && '📜'}
        </div>
        <h1 className="text-2xl font-display font-bold">
          {education.stage === 'none' && character.age < 5 && 'Too Young'}
          {education.stage === 'none' && character.age >= 18 && 'High School Graduate'}
          {education.stage === 'elementary' && 'Elementary School'}
          {education.stage === 'middle' && 'Middle School'}
          {education.stage === 'high' && 'High School'}
          {education.stage === 'university' && `University (${education.subject})`}
          {education.stage === 'graduated' && `Degree in ${education.subject}`}
        </h1>
        {education.stage !== 'none' && education.stage !== 'elementary' && education.stage !== 'middle' && character.age >= 15 && (
          <div className="mt-4 inline-block bg-primary/20 text-primary font-bold px-4 py-1 rounded-full">
            GPA: {character.gpa.toFixed(2)}
          </div>
        )}
      </Card>

      {education.loan && (
        <Card className="border-destructive/50 bg-destructive/10">
          <h3 className="font-bold text-destructive mb-2 flex items-center gap-2">
            <span>🏦</span> Student Loan Debt
          </h3>
          <p className="text-2xl font-bold">${Math.round(education.loan.amount).toLocaleString()}</p>
          <p className="text-sm text-muted-foreground mt-1">
            Interest rate: {(education.loan.interestRate * 100).toFixed(1)}% (Auto-paying yearly)
          </p>
        </Card>
      )}

      {education.stage === 'none' && character.age >= 18 && (
        <ActionButton 
          icon="🏛️" 
          label="Apply to University" 
          onClick={() => setShowUniModal(true)} 
        />
      )}

      {/* University Selection Modal */}
      <Modal isOpen={showUniModal} onClose={() => setShowUniModal(false)} title="Choose Your Major">
        <div className="grid grid-cols-1 gap-3">
          {UNIVERSITY_MAJORS.map(major => (
            <button
              key={major.id}
              onClick={() => handleApplyUni(major)}
              className="flex items-center justify-between p-4 rounded-xl border border-secondary-border bg-secondary hover:bg-secondary/80 text-left transition-colors active:scale-95"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{major.icon}</span>
                <span className="font-bold">{major.name}</span>
              </div>
              <div className="text-sm font-mono text-muted-foreground text-right">
                <div>${major.cost.toLocaleString()}/yr</div>
                <div>{major.years} years</div>
              </div>
            </button>
          ))}
        </div>
      </Modal>

      {/* Payment Selection Modal */}
      <Modal isOpen={showPaymentModal} onClose={() => setShowPaymentModal(false)} title={`Pay for ${selectedMajor?.name}`}>
        <p className="mb-4 text-center text-muted-foreground">
          Tuition is <strong className="text-white">${selectedMajor?.cost.toLocaleString()}</strong> per year. How will you pay?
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
            label="Get Student Loan" 
            variant="secondary"
            onClick={() => handlePayment('loan')} 
          />
          <ActionButton 
            icon="💵" 
            label="Pay Out of Pocket" 
            variant="secondary"
            disabled={character.money < (selectedMajor?.cost || 0)}
            onClick={() => handlePayment('cash')} 
          />
        </div>
      </Modal>

    </div>
  );
};
