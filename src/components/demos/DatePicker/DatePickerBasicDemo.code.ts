export const DatePickerBasicDemoCode = `'use client';

import * as React from 'react';
import { DatePicker } from 'twine-ui';

type DateRange = { start?: Date; end?: Date };

export const DatePickerBasicDemo = () => {
  const [value, setValue] = React.useState<DateRange>({});

  return (
    <div className="flex flex-col gap-2">
      <DatePicker
        value={value}
        onChange={setValue}
        placeholder="Select a date"
      />
    </div>
  );
}
`;
