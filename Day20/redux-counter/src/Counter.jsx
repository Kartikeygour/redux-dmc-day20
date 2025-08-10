import { useSelector } from "react-redux";

const Counter = () => {
	const count = useSelector((store) => store.counter.value);
	return <h2>Count: {count}</h2>;
};

export default Counter;
