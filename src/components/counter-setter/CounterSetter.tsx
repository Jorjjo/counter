import { useState } from 'react';
import styles from './App.module.css';
import { Input } from '../input/Input';
import { Button } from '../button/Button';

type SetterProps = {
    onSetMinMax: () => void;
    baseMaxValue: number;
    baseStartValue: number;
    onStartChange: (startValue: number) => void;
    onMaxChange: (maxValue: number) => void;
    disableButtons: (value: boolean) => void;
    handleSetMessage: (message: string | null) => void;
};
export function CounterSetter({
    onSetMinMax,
    baseMaxValue,
    baseStartValue,
    onStartChange,
    onMaxChange,
    disableButtons,
    handleSetMessage,
}: SetterProps) {
    const [startValue, setStartValue] = useState(baseStartValue);
    const [maxValue, setMaxValue] = useState(baseMaxValue);
    const [startValueError, setStartValueError] = useState<string | null>(null);
    const [maxValueError, setMaxValueError] = useState<string | null>(null);
    console.log('1', startValue);

    const handleBtnDisabled = () => {
        let isBtnDisabled = false;
        if (startValueError || maxValueError) {
            return (isBtnDisabled = true);
        }
        return isBtnDisabled;
    };

    const resetError = () => {
        setStartValueError(null);
        setMaxValueError(null);
    };

    const handleStartChange = (value: number) => {
        setStartValue(value);
        disableButtons(true);
        handleSetMessage('press set value');

        if (value >= maxValue || value < 0) {
            setStartValueError('error');
            handleSetMessage('error');
            return;
        }
        resetError();
    };

    const handleMaxChange = (value: number) => {
        setMaxValue(value);
        disableButtons(true);
        handleSetMessage('press set value');

        if (value <= startValue || value <= 0) {
            setMaxValueError('error');
            handleSetMessage('error');

            return;
        }
        resetError();
    };

    const onBtnClick = () => {
        onStartChange(startValue);
        onMaxChange(maxValue);
        onSetMinMax();
        disableButtons(false);
        handleSetMessage(null);
    };

    return (
        <div className={'box flex-col'}>
            <div className={styles.counterDisplay}>
                <div className={styles.inputWrapper}>
                    <h2 className={styles.inputTitle}>min value:</h2>
                    <Input
                        error={startValueError}
                        value={startValue}
                        onChange={handleStartChange}
                    />
                </div>
                <div className={styles.inputWrapper}>
                    <h2 className={styles.inputTitle}>max value:</h2>
                    <Input
                        error={maxValueError}
                        value={maxValue}
                        onChange={handleMaxChange}
                    />
                </div>
            </div>
            <div className={'btnsWrapper'}>
                <Button
                    onClick={onBtnClick}
                    title='set'
                    isDisabled={handleBtnDisabled()}
                />
            </div>
        </div>
    );
}
