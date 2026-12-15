import "./App.css";
import SimpleCounter from "./SimpleCounter";
import InputComponent from "./InputComponent";
import Form from "./Form";
import Theme from "./Theme/Theme";
import UserProfile from "./UserProfile/UserProfile";
import ProfileContextProvider from "./UserProfile/ProfileContextProvider";
import Counter from "./Counter/Counter";
import CounterContextProvider from "./Counter/CounterContextProvider";

function App() {
  return (
    <>
      <SimpleCounter />
      <InputComponent />
      <Form />
      <h2>React State, Hoooks and Context</h2>
      <Theme />
      <h2>React State, Hoooks and Context - L2</h2>
      <ProfileContextProvider>
        <UserProfile />
      </ProfileContextProvider>
      <h2>useReducer</h2>
      <CounterContextProvider>
        <Counter />
      </CounterContextProvider>
    </>
  );
}

export default App;
