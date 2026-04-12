import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Register from "../screens/Register";
import Login from "../screens/Login";
import BottomTab from "./BottomTab";
import SearchUser from "../screens/SearchUser";
import DetailPost from "../screens/PostDetail";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

const Stack = createNativeStackNavigator();
export default function RootStack() {
  // const isSignedIn = false;
  const { isSignedIn } = useContext(AuthContext);
  return (
    <Stack.Navigator>
      {isSignedIn ? (
        <>
          <Stack.Screen
            name="Home"
            component={BottomTab}
            options={{
              title: "",
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="SearchUser"
            component={SearchUser}
            options={{
              title: "",
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="PostDetail"
            component={DetailPost}
            options={{
              title: "",
              headerShown: false,
            }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Login"
            component={Login}
            options={{
              title: "",
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="Register"
            component={Register}
            options={{
              title: "",
              headerShown: false,
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
