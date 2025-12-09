import { defineStore } from 'pinia';
import { v4 as uuidv4 } from 'uuid';

export type ComponentType = 'title' | 'text' | 'button' | 'image' | 'input' | 'container';

export interface LowcodeNode {
  id: string;
  type: ComponentType;
  label: string;
  props: Record<string, any>;
  children?: LowcodeNode[];
}

interface PaletteItem {
  type: ComponentType;
  label: string;
  defaultProps: Record<string, any>;
  allowChildren?: boolean;
}

const PALETTE: PaletteItem[] = [
  {
    type: 'title',
    label: '标题',
    defaultProps: {
      text: '页面标题',
      level: 3,
      events: {},
      style: { margin: '8px 0', color: '#303133', fontSize: '20px', fontWeight: '600' }
    }
  },
  {
    type: 'text',
    label: '文本',
    defaultProps: {
      text: '这是一段描述文本',
      events: {},
      style: { margin: '6px 0', color: '#606266', fontSize: '14px' }
    }
  },
  {
    type: 'button',
    label: '按钮',
    defaultProps: { text: '主要按钮', type: 'primary', events: {}, style: { margin: '6px 0' } }
  },
  {
    type: 'image',
    label: '图片',
    defaultProps: { src: 'https://placehold.co/600x200', fit: 'cover', events: {}, style: { width: '100%' } }
  },
  {
    type: 'input',
    label: '输入框',
    defaultProps: { placeholder: '请输入内容', modelValue: '', events: {}, style: { margin: '6px 0' } }
  },
  {
    type: 'container',
    label: '容器',
    allowChildren: true,
    defaultProps: {
      shadow: 'hover',
      header: '容器',
      events: {},
      style: { margin: '10px 0', padding: '10px' }
    }
  }
];

export const useSchemaStore = defineStore('schema', {
  state: () => ({
    palette: PALETTE,
    nodes: [] as LowcodeNode[],
    selectedId: '' as string | ''
  }),
  getters: {
    selectedNode(state): LowcodeNode | undefined {
      return findNodeById(state.nodes, state.selectedId);
    }
  },
  actions: {
    createNode(type: ComponentType): LowcodeNode {
      const meta = PALETTE.find((item) => item.type === type);
      if (!meta) throw new Error(`Unknown component type: ${type}`);
      return {
        id: uuidv4(),
        type,
        label: meta.label,
        props: { ...meta.defaultProps },
        children: meta.allowChildren ? [] : undefined
      };
    },
    addNode(node: LowcodeNode, parentId?: string) {
      if (!parentId) {
        this.nodes.push(node);
        this.selectedId = node.id;
        return;
      }
      const parent = findNodeById(this.nodes, parentId);
      if (parent && parent.children) {
        parent.children.push(node);
        this.selectedId = node.id;
      }
    },
    removeNode(id: string) {
      this.nodes = removeNodeById(this.nodes, id);
      if (this.selectedId === id) {
        this.selectedId = '';
      }
    },
    selectNode(id: string) {
      this.selectedId = id;
    },
    updateNodeProps(id: string, props: Record<string, any>) {
      const node = findNodeById(this.nodes, id);
      if (node) {
        node.props = { ...node.props, ...props };
      }
    }
  }
});

function findNodeById(list: LowcodeNode[], id: string | ''): LowcodeNode | undefined {
  if (!id) return undefined;
  for (const item of list) {
    if (item.id === id) return item;
    if (item.children) {
      const found = findNodeById(item.children, id);
      if (found) return found;
    }
  }
  return undefined;
}

function removeNodeById(list: LowcodeNode[], id: string): LowcodeNode[] {
  return list
    .map((item) => {
      if (item.children) {
        item.children = removeNodeById(item.children, id);
      }
      return item;
    })
    .filter((item) => item.id !== id);
}

