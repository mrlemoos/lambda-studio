import type {Meta, StoryObj} from '@storybook/react-vite';
import {useCallback, useState} from 'react';
import {Combobox} from './combobox';

const fruits = [
  {value: 'apple', label: 'Apple'},
  {value: 'banana', label: 'Banana'},
  {value: 'cherry', label: 'Cherry'},
  {value: 'date', label: 'Date'},
  {value: 'elderberry', label: 'Elderberry'},
  {value: 'fig', label: 'Fig'},
  {value: 'grape', label: 'Grape'},
] as const;

type FruitValue = (typeof fruits)[number]['value'];

const meta: Meta<typeof Combobox<FruitValue>> = {
  title: 'Design System/Combobox',
  component: Combobox,
  args: {},
};
export default meta;
type Story = StoryObj<typeof Combobox<FruitValue>>;

export const Default: Story = {
  render: () => {
    const [query, setQuery] = useState('');

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64">
        <Combobox<FruitValue> onQueryChange={handleQueryChange}>
          <div className="relative">
            <Combobox.Input<FruitValue> displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''} />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button />
            </div>
          </div>
          <Combobox.Options anchor="bottom start">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
      </div>
    );
  },
};

export const WithDefaultValue: Story = {
  render: () => {
    const [query, setQuery] = useState('');

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64">
        <Combobox<FruitValue> defaultValue="banana" onQueryChange={handleQueryChange}>
          <div className="relative">
            <Combobox.Input<FruitValue> displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''} />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button />
            </div>
          </div>
          <Combobox.Options anchor="bottom start">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
      </div>
    );
  },
};

export const ControlledState: Story = {
  render: () => {
    const [selected, setSelected] = useState<FruitValue | null>('apple');
    const [query, setQuery] = useState('');

    const handleSelectionChange = useCallback((event: Combobox.SelectionEvent<FruitValue>) => {
      setSelected(event.value);
    }, []);

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64 space-y-4">
        <div>
          <p className="text-sm text-foreground/60">
            Selected: {selected ? fruits.find((f) => f.value === selected)?.label : 'None'}
          </p>
        </div>
        <Combobox<FruitValue>
          value={selected}
          onSelectionChange={handleSelectionChange}
          query={query}
          onQueryChange={handleQueryChange}
        >
          <div className="relative">
            <Combobox.Input<FruitValue> displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''} />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button />
            </div>
          </div>
          <Combobox.Options anchor="bottom start">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
      </div>
    );
  },
};

export const WithDefaultQuery: Story = {
  render: () => {
    const [query, setQuery] = useState('cher');

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64">
        <Combobox<FruitValue> defaultQuery="cher" onQueryChange={handleQueryChange}>
          <div className="relative">
            <Combobox.Input<FruitValue> displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''} />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button />
            </div>
          </div>
          <Combobox.Options anchor="bottom start">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
      </div>
    );
  },
};

export const KeepQueryOnClose: Story = {
  render: () => {
    const [query, setQuery] = useState('');

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64 space-y-4">
        <div>
          <p className="text-sm text-foreground/60">Query persists when combobox closes</p>
        </div>
        <Combobox<FruitValue> clearQueryOnClose={false} onQueryChange={handleQueryChange}>
          <div className="relative">
            <Combobox.Input<FruitValue> displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''} />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button />
            </div>
          </div>
          <Combobox.Options anchor="bottom start">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
      </div>
    );
  },
};

export const Disabled: Story = {
  render: () => {
    const [query, setQuery] = useState('');

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64">
        <Combobox<FruitValue> disabled onQueryChange={handleQueryChange}>
          <div className="relative">
            <Combobox.Input<FruitValue> displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''} />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button />
            </div>
          </div>
          <Combobox.Options anchor="bottom start">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
      </div>
    );
  },
};

export const HideChevron: Story = {
  render: () => {
    const [query, setQuery] = useState('');

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64">
        <Combobox<FruitValue> onQueryChange={handleQueryChange}>
          <div className="relative">
            <Combobox.Input<FruitValue> displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''} />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button hideChevron />
            </div>
          </div>
          <Combobox.Options anchor="bottom start">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
      </div>
    );
  },
};

export const HideSelectionIndicator: Story = {
  render: () => {
    const [query, setQuery] = useState('');

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64">
        <Combobox<FruitValue> defaultValue="banana" onQueryChange={handleQueryChange}>
          <div className="relative">
            <Combobox.Input<FruitValue> displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''} />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button />
            </div>
          </div>
          <Combobox.Options anchor="bottom start">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value} hideSelectionIndicator>
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
      </div>
    );
  },
};

export const EmptyState: Story = {
  render: () => {
    const [query, setQuery] = useState('xyz');

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64">
        <Combobox<FruitValue> defaultQuery="xyz" onQueryChange={handleQueryChange}>
          <div className="relative">
            <Combobox.Input<FruitValue> displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''} />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button />
            </div>
          </div>
          <Combobox.Options anchor="bottom start">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
      </div>
    );
  },
};

export const CustomStyling: Story = {
  render: () => {
    const [query, setQuery] = useState('');

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64">
        <Combobox<FruitValue> onQueryChange={handleQueryChange}>
          <div className="relative">
            <Combobox.Input<FruitValue>
              displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''}
              className="rounded-xl border-2 border-blue-500"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button className="text-blue-500" />
            </div>
          </div>
          <Combobox.Options anchor="bottom start" className="border-2 border-blue-500">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value} className="data-focus:bg-blue-500/20">
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
      </div>
    );
  },
};

export const WithNullableSelection: Story = {
  render: () => {
    const [selected, setSelected] = useState<FruitValue | null>(null);
    const [query, setQuery] = useState('');

    const handleSelectionChange = useCallback((event: Combobox.SelectionEvent<FruitValue>) => {
      setSelected(event.value);
    }, []);

    const handleQueryChange = useCallback((event: Combobox.QueryEvent) => {
      setQuery(event.query);
    }, []);

    const filteredFruits =
      query === '' ? fruits : fruits.filter((fruit) => fruit.label.toLowerCase().includes(query.toLowerCase()));

    return (
      <div className="w-64 space-y-4">
        <div>
          <p className="text-sm text-foreground/60">
            Selected: {selected ? fruits.find((f) => f.value === selected)?.label : 'None'}
          </p>
        </div>
        <Combobox<FruitValue>
          value={selected}
          onSelectionChange={handleSelectionChange}
          query={query}
          onQueryChange={handleQueryChange}
        >
          <div className="relative">
            <Combobox.Input<FruitValue> displayValue={(value) => fruits.find((f) => f.value === value)?.label ?? ''} />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <Combobox.Button />
            </div>
          </div>
          <Combobox.Options anchor="bottom start">
            {filteredFruits.length === 0 ? (
              <div className="px-3 py-2 text-sm text-foreground/60">No results found</div>
            ) : (
              filteredFruits.map((fruit) => (
                <Combobox.Option key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Combobox>
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="rounded-lg bg-foreground/5 px-3 py-1.5 text-sm text-foreground hover:bg-foreground/10"
        >
          Clear Selection
        </button>
      </div>
    );
  },
};
