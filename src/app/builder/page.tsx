"use client";

import { useState } from "react";
import { Palette, createInstanceFromPalette } from "@/components/builder/palette";
import {
  BuilderCanvas,
  createInitialState,
  getComponentById,
} from "@/components/builder/canvas";
import { ComponentEditor } from "@/components/builder/component-editor";
import type { BuilderState, ComponentInstance } from "@/types/builder";
import type { PaletteComponentId } from "@/types/builder";

export default function BuilderPage() {
  const [state, setState] = useState<BuilderState>(() => createInitialState());
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);

  const selectedComponent: ComponentInstance | null = getComponentById(
    state,
    selectedComponentId,
  );

  const handleSelectComponent = (cmp: ComponentInstance | null) => {
    setSelectedComponentId(cmp?.id ?? null);
  };

  const handleAddFromPalette = (id: PaletteComponentId) => {
    // Convenience: add to the first column of the first section, or create one
    if (state.sections.length === 0) {
      const initial = createInitialState();
      setState(initial);
      const instance = createInstanceFromPalette(id);
      const firstSection = initial.sections[0];
      const firstColumn = firstSection.columns[0];
      firstColumn.components.push(instance);
      setState({ ...initial });
      setSelectedComponentId(instance.id);
      return;
    }

    const instance = createInstanceFromPalette(id);
    const [firstSection, ...rest] = state.sections;
    const [firstColumn, ...otherCols] = firstSection.columns;
    const nextFirstColumn = {
      ...firstColumn,
      components: [...firstColumn.components, instance],
    };
    const nextSections: BuilderState["sections"] = [
      { ...firstSection, columns: [nextFirstColumn, ...otherCols] },
      ...rest,
    ];
    setState({ ...state, sections: nextSections });
    setSelectedComponentId(instance.id);
  };

  const handleUpdateSelectedComponent = (updated: ComponentInstance) => {
    setState((prev) => {
      const nextSections = prev.sections.map((section) => ({
        ...section,
        columns: section.columns.map((col) => ({
          ...col,
          components: col.components.map((cmp) =>
            cmp.id === updated.id ? updated : cmp,
          ),
        })),
      }));
      return { ...prev, sections: nextSections };
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <div className="flex h-[calc(100vh-0px)] flex-1 overflow-hidden">
        <Palette onAddClick={handleAddFromPalette} />
        <BuilderCanvas
          state={state}
          onChange={setState}
          selectedComponentId={selectedComponentId}
          onSelectComponent={handleSelectComponent}
        />
        <ComponentEditor component={selectedComponent} onChange={handleUpdateSelectedComponent} />
      </div>
    </div>
  );
}


