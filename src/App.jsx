import "./App.css";
import Counter from "./Counter";
import InputComponent from "./InputComponent";
import Form from "./Form";
import Theme from "./Theme/Theme";
import UserProfile from "./UserProfile/UserProfile";
import ProfileContextProvider from "./UserProfile/ProfileContextProvider";

function App() {
  return (
    <>
      <Counter />
      <InputComponent />
      <Form />
      <h2>React State, Hoooks and Context</h2>
      <Theme />
      <h2>React State, Hoooks and Context - L2</h2>
      <ProfileContextProvider>
        <UserProfile />
      </ProfileContextProvider>
    </>
  );
}

export default App;
