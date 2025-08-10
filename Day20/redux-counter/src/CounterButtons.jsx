import { useDispatch } from "react-redux";
import { increment, decrement } from "./counterSlice";

const CounterButtons = () => {
	const dispatch = useDispatch();
	const handleIncrementClick = () => {
		const incrAction = increment(5);
		dispatch(incrAction);
	};
	const handleDecrementClick = () => {
		const decrAction = decrement();
		dispatch(decrAction);
	};
	return (
		<div>
			<button onClick={handleIncrementClick}>Increment</button>
			<button onClick={handleDecrementClick}>Decrement</button>
		</div>
	);
};

export default CounterButtons;
