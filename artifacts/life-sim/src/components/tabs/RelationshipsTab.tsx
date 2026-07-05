import React, { useState } from 'react';
import { useGame } from '../../lib/useGame';
import { Card, ActionButton, ProgressBar, Modal } from '../ui/Shared';
import { getRandomFemaleName, getRandomMaleName, getRandomQuality } from '../../lib/constants';

export const RelationshipsTab = () => {
  const { state, dispatch } = useGame();
  const { relationships, character } = state;
  const [activeSubTab, setActiveSubTab] = useState<'family' | 'romantic'>('family');
  const [selectedPerson, setSelectedPerson] = useState<any>(null);
  const [showPersonModal, setShowPersonModal] = useState(false);
  const [showDatingModal, setShowDatingModal] = useState(false);
  const [potentialPartner, setPotentialPartner] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [showWeddingModal, setShowWeddingModal] = useState(false);
  const [showPetModal, setShowPetModal] = useState(false);
  const [petName, setPetName] = useState('');

  const openPersonMenu = (person: any) => {
    setSelectedPerson(person);
    setShowPersonModal(true);
  };

  const handleFindDate = () => {
    setIsSearching(true);
    setShowDatingModal(true);
    setTimeout(() => {
      const isOppositeMale = character.gender === 'female';
      const name = isOppositeMale ? getRandomMaleName() : getRandomFemaleName();
      setPotentialPartner({
        id: Math.random().toString(),
        name,
        gender: isOppositeMale ? 'male' : 'female',
        age: character.age + Math.floor(Math.random() * 5) - 2,
        qualities: [getRandomQuality(), getRandomQuality(), getRandomQuality()],
        relationship: 50 + Math.floor(Math.random() * 30),
        status: 'dating',
        timeSpentThisYear: 0
      });
      setIsSearching(false);
    }, 1500);
  };

  const acceptDate = () => {
    dispatch({ type: 'START_DATING', payload: { partner: potentialPartner } });
    setShowDatingModal(false);
    setPotentialPartner(null);
  };

  return (
    <div className="space-y-6 pb-24 animate-in slide-in-from-bottom-4 duration-300">
      <div className="flex bg-secondary p-1 rounded-xl">
        <button 
          className={`flex-1 py-2 rounded-lg font-bold transition-colors ${activeSubTab === 'family' ? 'bg-primary text-white shadow-md' : 'text-muted-foreground'}`}
          onClick={() => setActiveSubTab('family')}
        >
          Family
        </button>
        <button 
          className={`flex-1 py-2 rounded-lg font-bold transition-colors ${activeSubTab === 'romantic' ? 'bg-primary text-white shadow-md' : 'text-muted-foreground'}`}
          onClick={() => setActiveSubTab('romantic')}
        >
          Romantic
        </button>
      </div>

      {activeSubTab === 'family' && (
        <div className="space-y-4">
          <div className="space-y-2">
            {[...relationships.parents, ...relationships.siblings, ...relationships.children].map(member => (
              <Card key={member.id} className="!p-3" onClick={() => openPersonMenu(member)}>
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${!member.isAlive ? 'bg-black/40 grayscale' : 'bg-secondary'}`}>
                    {member.isAlive ? (member.relation === 'mother' || member.relation === 'sister' ? '👩' : '👨') : '💀'}
                    {(member as any).isAdopted && '🍼'}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold flex items-center gap-2">
                        {member.name} 
                        <span className="text-xs font-normal text-muted-foreground capitalize">({(member as any).relation || 'child'})</span>
                      </h4>
                      <span className="text-sm text-muted-foreground">Age {member.age}</span>
                    </div>
                    {member.isAlive ? (
                      <ProgressBar value={member.relationship} colorClass="bg-pink-500" />
                    ) : (
                      <p className="text-xs text-red-400">Deceased: {(member as any).causeOfDeath || 'Natural causes'}</p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {relationships.pets.length > 0 && (
            <div className="space-y-2 pt-4">
              <h3 className="font-display font-bold text-lg mb-2">Pets</h3>
              {relationships.pets.map(pet => (
                <Card key={pet.id} className="!p-3 flex items-center gap-3">
                  <div className={`text-3xl ${!pet.isAlive && 'grayscale opacity-50'}`}>{pet.species}</div>
                  <div>
                    <h4 className="font-bold">{pet.name}</h4>
                    <p className="text-sm text-muted-foreground">{pet.isAlive ? `Age ${pet.age}` : 'Passed away'}</p>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {character.age > 18 && (
            <div className="pt-4 space-y-3">
              <ActionButton icon="🍼" label="Adopt a Baby ($10,000)" variant="secondary" disabled={character.money < 10000} onClick={() => dispatch({ type: 'ADOPT_BABY', payload: { cost: 10000 } })} />
              <ActionButton icon="🐾" label="Adopt a Pet" variant="secondary" onClick={() => setShowPetModal(true)} />
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'romantic' && (
        <div className="space-y-4">
          {!relationships.partner ? (
            character.age >= 16 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-6 animate-bounce">💘</div>
                <h3 className="text-2xl font-display font-bold mb-6">Looking for love?</h3>
                <ActionButton icon="📱" label="Open Dating App" onClick={handleFindDate} />
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <div className="text-4xl mb-4">🧸</div>
                <p>You're too young to date.</p>
              </div>
            )
          ) : (
            <div className="space-y-4">
              <Card className="!p-5 text-center">
                <h2 className="text-sm uppercase tracking-widest text-pink-400 font-bold mb-4">{relationships.partner.status}</h2>
                <div className="w-24 h-24 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-5xl">
                  {relationships.partner.gender === 'male' ? '👨' : '👩'}
                </div>
                <h1 className="text-2xl font-display font-bold mb-1">{relationships.partner.name}, {relationships.partner.age}</h1>
                <p className="text-sm text-muted-foreground mb-4">
                  {relationships.partner.qualities.join(' • ')}
                </p>
                <div className="mb-6">
                  <ProgressBar value={relationships.partner.relationship} colorClass="bg-pink-500" />
                </div>
                
                <div className="space-y-3">
                  <ActionButton icon="🍝" label="Spend Time" variant="secondary" onClick={() => dispatch({ type: 'SPEND_TIME_PARTNER' })} />
                  <ActionButton icon="🎁" label="Give Gift ($100)" variant="secondary" disabled={character.money < 100} onClick={() => dispatch({ type: 'GIFT_PARTNER', payload: { cost: 100 } })} />
                  
                  {relationships.partner.status === 'dating' && relationships.partner.relationship > 70 && character.age >= 18 && (
                    <ActionButton icon="💍" label="Propose Engagement" onClick={() => {
                      setSelectedPerson(relationships.partner);
                      setShowPersonModal(true); // Re-use modal for options
                    }} />
                  )}
                  
                  {relationships.partner.status === 'engaged' && (
                    <ActionButton icon="💒" label="Get Married" onClick={() => setShowWeddingModal(true)} />
                  )}

                  {relationships.partner.status === 'married' && (
                    <ActionButton icon="👶" label="Try for Baby" onClick={() => dispatch({ type: 'TRY_FOR_BABY' })} />
                  )}

                  <ActionButton icon="💔" label="Break Up" variant="danger" onClick={() => {
                    if (confirm('Are you sure?')) dispatch({ type: 'BREAK_UP' });
                  }} />
                </div>
              </Card>
            </div>
          )}
        </div>
      )}

      {/* Person Action Modal */}
      <Modal isOpen={showPersonModal && selectedPerson !== null} onClose={() => setShowPersonModal(false)} title={`Interact with ${selectedPerson?.name}`}>
        {selectedPerson && (
          <div className="space-y-3">
            {selectedPerson.isAlive ? (
              <>
                <ActionButton icon="☕" label="Spend Time" variant="secondary" onClick={() => {
                  dispatch({ type: 'SPEND_TIME_FAMILY', payload: { id: selectedPerson.id } });
                  setShowPersonModal(false);
                }} />
                <ActionButton icon="🎁" label="Give Gift ($50)" variant="secondary" disabled={character.money < 50} onClick={() => {
                  dispatch({ type: 'GIFT_FAMILY', payload: { id: selectedPerson.id, cost: 50 } });
                  setShowPersonModal(false);
                }} />
                {selectedPerson.status === 'dating' && (
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <h3 className="font-bold text-center text-pink-400">Buy a Ring</h3>
                    <ActionButton icon="💍" label="Basic Ring ($500)" variant="secondary" disabled={character.money < 500} onClick={() => {
                      dispatch({ type: 'PROPOSE', payload: { ringCost: 500, successChance: 0.5 + selectedPerson.relationship/200 + 0.05 } });
                      setShowPersonModal(false);
                    }} />
                    <ActionButton icon="💎" label="Diamond Ring ($5,000)" variant="secondary" disabled={character.money < 5000} onClick={() => {
                      dispatch({ type: 'PROPOSE', payload: { ringCost: 5000, successChance: 0.5 + selectedPerson.relationship/200 + 0.3 } });
                      setShowPersonModal(false);
                    }} />
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-3">
                <h3 className="text-center font-bold mb-4">Arrange Funeral</h3>
                <ActionButton icon="🔥" label="Cremation ($1,500)" variant="secondary" disabled={character.money < 1500} onClick={() => {
                  dispatch({ type: 'FUNERAL_FAMILY', payload: { id: selectedPerson.id, cost: 1500, type: 'Cremation' } });
                  setShowPersonModal(false);
                }} />
                <ActionButton icon="⚰️" label="Burial ($3,500)" variant="secondary" disabled={character.money < 3500} onClick={() => {
                  dispatch({ type: 'FUNERAL_FAMILY', payload: { id: selectedPerson.id, cost: 3500, type: 'Burial' } });
                  setShowPersonModal(false);
                }} />
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Dating App Modal */}
      <Modal isOpen={showDatingModal} onClose={() => { setShowDatingModal(false); setPotentialPartner(null); }} title="Dating App">
        {isSearching ? (
          <div className="py-12 flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-muted-foreground animate-pulse">Finding a match...</p>
          </div>
        ) : potentialPartner ? (
          <div className="text-center animate-in zoom-in-95">
            <div className="w-24 h-24 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-5xl">
              {potentialPartner.gender === 'male' ? '👨' : '👩'}
            </div>
            <h2 className="text-2xl font-bold mb-1">{potentialPartner.name}, {potentialPartner.age}</h2>
            <div className="text-primary font-bold mb-4">Compatibility: {Math.floor(Math.random() * 30 + 70)}%</div>
            <p className="mb-6 text-muted-foreground">{potentialPartner.qualities.join(' • ')}</p>
            <div className="flex gap-4">
              <button className="flex-1 p-4 bg-secondary rounded-xl font-bold text-xl hover:bg-secondary/80" onClick={() => { setShowDatingModal(false); setPotentialPartner(null); }}>❌ Skip</button>
              <button className="flex-1 p-4 bg-pink-500 rounded-xl font-bold text-xl text-white hover:bg-pink-600 shadow-[0_0_15px_rgba(236,72,153,0.4)]" onClick={acceptDate}>💚 Like</button>
            </div>
          </div>
        ) : null}
      </Modal>

      {/* Wedding Modal */}
      <Modal isOpen={showWeddingModal} onClose={() => setShowWeddingModal(false)} title="Plan Wedding">
        <div className="space-y-4">
          <ActionButton icon="💐" label="Simple Wedding ($1,000)" variant="secondary" disabled={character.money < 1000} onClick={() => {
            dispatch({ type: 'GET_MARRIED', payload: { weddingCost: 1000, honeymoonCost: 0, weddingType: 'Simple', location: 'Home' } });
            setShowWeddingModal(false);
          }} />
          <ActionButton icon="💍" label="Traditional Wedding ($5,000)" variant="secondary" disabled={character.money < 5000} onClick={() => {
            dispatch({ type: 'GET_MARRIED', payload: { weddingCost: 5000, honeymoonCost: 2000, weddingType: 'Traditional', location: 'Hawaii' } });
            setShowWeddingModal(false);
          }} />
          <ActionButton icon="🏖️" label="Destination Wedding ($20,000)" variant="secondary" disabled={character.money < 20000} onClick={() => {
            dispatch({ type: 'GET_MARRIED', payload: { weddingCost: 15000, honeymoonCost: 5000, weddingType: 'Lavish', location: 'Maldives' } });
            setShowWeddingModal(false);
          }} />
        </div>
      </Modal>

      {/* Pet Modal */}
      <Modal isOpen={showPetModal} onClose={() => setShowPetModal(false)} title="Adopt a Pet">
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Pet's Name" 
            className="w-full bg-input p-4 rounded-xl text-white outline-none focus:ring-2 ring-primary"
            value={petName}
            onChange={(e) => setPetName(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-2">
            {[
              { s: '🐶', n: 'Dog', c: 500 },
              { s: '🐱', n: 'Cat', c: 300 },
              { s: '🐰', n: 'Rabbit', c: 150 },
              { s: '🦜', n: 'Parrot', c: 400 },
            ].map(pet => (
              <button 
                key={pet.n}
                disabled={!petName || character.money < pet.c}
                className="p-4 bg-secondary rounded-xl disabled:opacity-50 active:scale-95 transition-all"
                onClick={() => {
                  dispatch({ type: 'ADOPT_PET', payload: { species: pet.s, name: petName, cost: pet.c } });
                  setShowPetModal(false);
                  setPetName('');
                }}
              >
                <div className="text-3xl mb-2">{pet.s}</div>
                <div className="font-bold">{pet.n}</div>
                <div className="text-xs text-muted-foreground">${pet.c}</div>
              </button>
            ))}
          </div>
        </div>
      </Modal>

    </div>
  );
};
