import type {Meta, StoryObj} from '@storybook/react-vite';
import {Dock} from './dock';

const meta: Meta<Dock.Props> = {
  title: 'Design System/Dock',
  component: Dock,
  args: {},
};
export default meta;
type Story = StoryObj<Dock.Props>;

export const Default: Story = {
  args: {
    children: [
      <Dock.Item key="1">Home</Dock.Item>,
      <Dock.Item key="2">Projects</Dock.Item>,
      <Dock.Item key="3">Settings</Dock.Item>,
    ],
  },
};

export const ActiveVariant: Story = {
  args: {
    children: [
      <Dock.Item key="1">Home</Dock.Item>,
      <Dock.Item key="2" variant="active">
        Projects
      </Dock.Item>,
      <Dock.Item key="3">Settings</Dock.Item>,
    ],
  },
};

export const WithShortcuts: Story = {
  args: {
    children: [
      <Dock.Item key="1" shortcut="⌘+H">
        Home
      </Dock.Item>,
      <Dock.Item key="2" shortcut="⌘+P">
        Projects
      </Dock.Item>,
      <Dock.Item key="3" shortcut="⌘+S">
        Settings
      </Dock.Item>,
    ],
  },
};

export const WithDifferentShortcutModifiers: Story = {
  args: {
    children: [
      <Dock.Item key="1" shortcut="⌘+H">
        Command
      </Dock.Item>,
      <Dock.Item key="2" shortcut="⌥+A">
        Option
      </Dock.Item>,
      <Dock.Item key="3" shortcut="⇧+S">
        Shift
      </Dock.Item>,
      <Dock.Item key="4" shortcut="⌃+C">
        Control
      </Dock.Item>,
    ],
  },
};

export const MixedVariantsAndShortcuts: Story = {
  args: {
    children: [
      <Dock.Item key="1" shortcut="⌘+H">
        Home
      </Dock.Item>,
      <Dock.Item key="2" variant="active" shortcut="⌘+P">
        Projects
      </Dock.Item>,
      <Dock.Item key="3">About</Dock.Item>,
      <Dock.Item key="4" shortcut="⌘+S">
        Settings
      </Dock.Item>,
    ],
  },
};

export const AsLink: Story = {
  args: {
    children: [
      // @ts-expect-error - href is valid when as="a"
      <Dock.Item key="1" as="a" href="#home">
        Home
      </Dock.Item>,
      // @ts-expect-error - href is valid when as="a"
      <Dock.Item key="2" as="a" href="#projects" variant="active">
        Projects
      </Dock.Item>,
      // @ts-expect-error - href is valid when as="a"
      <Dock.Item key="3" as="a" href="#settings">
        Settings
      </Dock.Item>,
    ],
  },
};

export const CustomStyling: Story = {
  args: {
    className: 'border-2 border-blue-500 bg-blue-500/10',
    children: [
      <Dock.Item key="1" className="border-blue-300 text-blue-600">
        Home
      </Dock.Item>,
      <Dock.Item key="2" className="border-blue-300 text-blue-600" variant="active">
        Projects
      </Dock.Item>,
      <Dock.Item key="3" className="border-blue-300 text-blue-600">
        Settings
      </Dock.Item>,
    ],
  },
};

export const SingleItem: Story = {
  args: {
    children: [
      <Dock.Item key="1" shortcut="⌘+H">
        Home
      </Dock.Item>,
    ],
  },
};

export const ManyItems: Story = {
  args: {
    children: [
      <Dock.Item key="1">Home</Dock.Item>,
      <Dock.Item key="2">Projects</Dock.Item>,
      <Dock.Item key="3" variant="active">
        Dashboard
      </Dock.Item>,
      <Dock.Item key="4">Analytics</Dock.Item>,
      <Dock.Item key="5">Settings</Dock.Item>,
      <Dock.Item key="6">Profile</Dock.Item>,
      <Dock.Item key="7">Help</Dock.Item>,
    ],
  },
};

export const WithIcons: Story = {
  args: {
    children: [
      <Dock.Item key="1" shortcut="⌘+H">
        <span aria-hidden="true">🏠</span> Home
      </Dock.Item>,
      <Dock.Item key="2" variant="active" shortcut="⌘+P">
        <span aria-hidden="true">📁</span> Projects
      </Dock.Item>,
      <Dock.Item key="3" shortcut="⌘+S">
        <span aria-hidden="true">⚙️</span> Settings
      </Dock.Item>,
    ],
  },
};

export const IconsOnly: Story = {
  args: {
    children: [
      <Dock.Item key="1" aria-label="Home" shortcut="⌘+H">
        <span aria-hidden="true">🏠</span>
      </Dock.Item>,
      <Dock.Item key="2" aria-label="Projects" variant="active" shortcut="⌘+P">
        <span aria-hidden="true">📁</span>
      </Dock.Item>,
      <Dock.Item key="3" aria-label="Settings" shortcut="⌘+S">
        <span aria-hidden="true">⚙️</span>
      </Dock.Item>,
    ],
  },
};

export const DisabledItems: Story = {
  args: {
    children: [
      <Dock.Item key="1">Home</Dock.Item>,
      <Dock.Item key="2" disabled>
        Projects (disabled)
      </Dock.Item>,
      <Dock.Item key="3">Settings</Dock.Item>,
    ],
  },
};

export const WithClickHandlers: Story = {
  args: {
    children: [
      <Dock.Item key="1" onClick={() => console.log('Home clicked')}>
        Home
      </Dock.Item>,
      <Dock.Item key="2" onClick={() => console.log('Projects clicked')} variant="active">
        Projects
      </Dock.Item>,
      <Dock.Item key="3" onClick={() => console.log('Settings clicked')}>
        Settings
      </Dock.Item>,
    ],
  },
};

export const Empty: Story = {
  args: {
    children: [],
  },
};
