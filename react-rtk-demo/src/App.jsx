import "./App.css";
import UserView from "./features/user/UserView";
import CakeView from "./features/cake/CakeView";
import IcecreamView from "./features/icecream/IcecreamView";

function App() {
  return (
    <>
      <CakeView />
      <IcecreamView />
      <UserView />
    </>
  );
}

export default App;
