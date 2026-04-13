import { Button } from '../button/Button';
import { CounterDisplay } from './counter-display/CounterDisplay';
// import styles from './Counter.module.css';

type CounterProps = {
    currentCount: number;
    incrementCount: () => void;
    resetCount: () => void;
    maxCount: number;
    minCount: number;
};

export function Counter({
    currentCount,
    incrementCount,
    resetCount,
    maxCount,
    minCount,
}: CounterProps) {
    const isIncrementBtnDisabled = currentCount >= maxCount;
    const isResetBtnDisabled = currentCount === minCount;

    return (
        <div className={'box flex-col'}>
            <CounterDisplay
                value={currentCount}
                maxCount={maxCount}
                currentCount={currentCount}
            />
            <div className={'btnsWrapper'}>
                <Button
                    onClick={incrementCount}
                    title='inc'
                    isDisabled={isIncrementBtnDisabled}
                />
                <Button
                    onClick={resetCount}
                    title='reset'
                    isDisabled={isResetBtnDisabled}
                />
            </div>
        </div>
    );
}
