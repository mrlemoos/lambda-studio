import type {Meta, StoryObj} from '@storybook/react-vite';
import Button from './button';

const meta: Meta<Button.Props> = {
  title: 'Design System/Button',
  component: Button,
  args: {
    children: 'Button label',
    loading: false,
    loadingText: 'Loading...',
  },
};
export default meta;
type Story = StoryObj<Button.Props>;

export const Default: Story = {};

export const Loading: Story = {
  args: {
    loading: true,
  },
};

export const LoadingTextCustom: Story = {
  args: {
    loading: true,
    loadingText: 'Custom loading text',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
