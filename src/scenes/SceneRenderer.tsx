import React from 'react';
import {SceneDef} from '../data/types';
import {HookScene} from './HookScene';
import {ListScene} from './ListScene';
import {FormulaScene} from './FormulaScene';
import {SheetScene} from './SheetScene';
import {CompareScene} from './CompareScene';
import {KeysScene} from './KeysScene';
import {DropdownScene} from './DropdownScene';
import {FlowScene} from './FlowScene';
import {OutroScene} from './OutroScene';

import {CameraPunch} from '../components/MotionFX';

export const SceneRenderer: React.FC<{scene: SceneDef}> = ({scene}) => {
  const renderInner = () => {
    switch (scene.type) {
    case 'hook':
      return (
        <HookScene
          emoji={scene.emoji}
          title={scene.title}
          highlight={scene.highlight}
          sub={scene.sub}
          comment={scene.comment}
        />
      );
    case 'list':
      return (
        <ListScene
          title={scene.title}
          bad={scene.bad}
          items={scene.items}
          stamp={scene.stamp}
        />
      );
    case 'formula':
      return (
        <FormulaScene
          title={scene.title}
          cell={scene.cell}
          formula={scene.formula}
          args={scene.args}
        />
      );
    case 'sheet':
      return (
        <SheetScene
          title={scene.title}
          bar={scene.bar}
          columns={scene.columns}
          rows={scene.rows}
          highlightRows={scene.highlightRows}
          fillCol={scene.fillCol}
          fillFrom={scene.fillFrom}
          colorize={scene.colorize}
          dataBarCol={scene.dataBarCol}
          removeRows={scene.removeRows}
          result={scene.result}
        />
      );
    case 'compare':
      return (
        <CompareScene
          title={scene.title}
          style={scene.style}
          markDup={scene.markDup}
          leftLabel={scene.leftLabel}
          rightLabel={scene.rightLabel}
          left={scene.left}
          right={scene.right}
        />
      );
    case 'keys':
      return <KeysScene title={scene.title} combos={scene.combos} />;
    case 'dropdown':
      return (
        <DropdownScene
          title={scene.title}
          label={scene.label}
          placeholder={scene.placeholder}
          options={scene.options}
          selected={scene.selected}
        />
      );
    case 'flow':
      return (
        <FlowScene
          title={scene.title}
          example={scene.example}
          condition={scene.condition}
          yes={scene.yes}
          no={scene.no}
          exampleBranch={scene.exampleBranch}
        />
      );
    case 'outro':
      return <OutroScene title={scene.title} question={scene.question} />;
    default:
      return null;
    }
  };

  return <CameraPunch>{renderInner()}</CameraPunch>;
};
