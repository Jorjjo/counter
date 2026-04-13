import type { Message } from '../../../App';
import styles from '../Counter.module.css';
type CounterDisplayProps = {
    value: number;
    className?: string;
    currentCount: number;
    maxCount: number;
    message: Message | null;
};

function getBaseCountClassName() {
    return styles.count;
}

function getMaxCountClassName(currentCount: number, maxCount: number) {
    if (currentCount === maxCount) return styles.maxCount;
    return '';
}

function getErrorMessageClassName(messageType: string | undefined) {
    if (messageType === 'error') {
        return styles.errorMessage;
    }
    if (messageType === 'info') {
        return styles.infoMessage;
    }
    return '';
}

export function CounterDisplay({
    value,
    currentCount,
    maxCount,
    message,
}: CounterDisplayProps) {
    const countClassName = `
        ${getBaseCountClassName()}
        ${getMaxCountClassName(currentCount, maxCount)}
        ${getErrorMessageClassName(message?.type)}
    `;

    return (
        <div className={styles.counterDisplay}>
            <h1 className={countClassName}>{message?.text || value}</h1>
        </div>
    );
}
