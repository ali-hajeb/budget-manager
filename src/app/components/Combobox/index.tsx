import { ComboboxStore, Input, InputBase, Combobox as MCombobox, useCombobox } from '@mantine/core';
import { JSX } from 'react';

export interface IComboBoxProps {
    label?: string;
    setValue?: React.Dispatch<React.SetStateAction<string | null>>;
    value: string | null;
    placeholder?: string;
    items: string[];
}

export default function ComboBox({label, items, value, setValue, placeholder}: IComboBoxProps): JSX.Element {
    const combobox = useCombobox({
        onDropdownClose: () => combobox.resetSelectedOption(),
    });

    const options = items.map((item) => (
        <MCombobox.Option value={item} key={item}>
            {item}
        </MCombobox.Option>
    ));
    return (
        <Input.Wrapper label={label}>
            <MCombobox
                store={combobox}
                onOptionSubmit={(val) => {
                    if (setValue) setValue(val);
                    combobox.closeDropdown();
                }}
            >
                <MCombobox.Target>
                    <InputBase 
                        component="button"
                        type="button"
                        pointer
                        rightSection={<MCombobox.Chevron />}
                        rightSectionPointerEvents="none"
                        onClick={() => combobox.toggleDropdown()}>
                        {value || <Input.Placeholder>{placeholder}</Input.Placeholder>}
                    </InputBase>
                </MCombobox.Target>

                <MCombobox.Dropdown >
                    <MCombobox.Options>{options}</MCombobox.Options>
                </MCombobox.Dropdown>
            </MCombobox>
        </Input.Wrapper>
    );

}
