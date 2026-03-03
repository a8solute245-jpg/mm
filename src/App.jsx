import { useState } from 'react';
import styles from './App.module.css';

const NUMS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export const App = () => {
	const [operand1, setOperand1] = useState('');
	const [operator, setOperator] = useState('');
	const [operand2, setOperand2] = useState('');
	const [isResult, setIsResult] = useState(false);

	const onNum = (n) => {
		if (operator === '') {
			setOperand1(operand1 + n);
		} else {
			setOperand2(operand2 + n);
		}
		setIsResult(false);
	};

	const onOp = (op) => {
		if (op === 'C') {
			setOperand1('');
			setOperator('');
			setOperand2('');
			setIsResult(false);
		} else if (operand1 !== '') {
			setOperator(op);
			setIsResult(false);
		}
	};

	const onEq = () => {
		if (operand1 !== '' && operand2 !== '' && operator !== '') {
			const a = Number(operand1);
			const b = Number(operand2);
			let r = 0;

			if (operator === '+') r = a + b;
			if (operator === '-') r = a - b;

			setOperand1(String(r));
			setOperator('');
			setOperand2('');
			setIsResult(true);
		}
	};

	return (
		<div className={styles.calc}>
			<div className={`${styles.screen} ${isResult ? styles.result : ''}`}>
				{operand1} {operator} {operand2}
			</div>

			<div className={styles.buttons}>
				{NUMS.map((n) => (
					<button key={n} onClick={() => onNum(n)}>
						{n}
					</button>
				))}

				<button onClick={() => onOp('+')}>+</button>
				<button onClick={() => onOp('-')}>-</button>
				<button onClick={onEq}>=</button>
				<button onClick={() => onOp('C')}>C</button>
			</div>
		</div>
	);
};

export default App;