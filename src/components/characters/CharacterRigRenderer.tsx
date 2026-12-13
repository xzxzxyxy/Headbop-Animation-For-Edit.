import React from 'react';
import { CharacterId, HeadbopRefs } from '../../types/presenter';
import { SubaruRig } from './SubaruRig';
import { NarutoRig } from './NarutoRig';
import { LuffyRig } from './LuffyRig';
import { GokuRig } from './GokuRig';
import { JjkRig } from './JjkRig';
import { DeathNoteRig } from './DeathNoteRig';
import { AotBleachRig } from './AotBleachRig';

interface CharacterRigRendererProps {
  characterId: CharacterId;
  formId: string;
  rigRefs: React.RefObject<HeadbopRefs>;
}

export const CharacterRigRenderer: React.FC<CharacterRigRendererProps> = ({
  characterId,
  formId,
  rigRefs,
}) => {
  // Ensure optional refs are cleared when switching rigs
  rigRefs.current.accessoryGroup = null;
  rigRefs.current.auraGroup = null;

  const renderRig = () => {
    switch (characterId) {
      case 'subaru':
        return <SubaruRig formId={formId} rigRefs={rigRefs} />;
      case 'naruto':
        return <NarutoRig formId={formId} rigRefs={rigRefs} />;
      case 'luffy':
        return <LuffyRig formId={formId} rigRefs={rigRefs} />;
      case 'goku':
        return <GokuRig formId={formId} rigRefs={rigRefs} />;
      case 'gojo':
      case 'sukuna':
        return <JjkRig characterId={characterId} formId={formId} rigRefs={rigRefs} />;
      case 'light':
      case 'l':
        return <DeathNoteRig characterId={characterId} rigRefs={rigRefs} />;
      case 'eren':
      case 'ichigo':
        return <AotBleachRig characterId={characterId} formId={formId} rigRefs={rigRefs} />;
    }
  };

  return (
    <g>
      {/* Ground Contact Shadow */}
      <ellipse
        ref={(el) => {
          rigRefs.current.shadowEllipse = el;
        }}
        cx="400"
        cy="472"
        rx="125"
        ry="16"
        fill="#000000"
        opacity="0.48"
        style={{ transformOrigin: '400px 472px' }}
      />
      {renderRig()}
    </g>
  );
};
