import type {Meta, StoryObj} from '@storybook/react-vite';
import Card from './card';

const meta: Meta<Card.Props> = {
  title: 'Design System/Card',
  component: Card,
  args: {
    children: 'Card content',
  },
};
export default meta;
type Story = StoryObj<Card.Props>;

export const Default: Story = {};
