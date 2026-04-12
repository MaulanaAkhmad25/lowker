import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Register from "../screens/Register";
import Login from "../screens/Login";
import BottomTab from "./BottomTab";
import SearchUser from "../screens/SearchUser";
import DetailPost from "../screens/PostDetail";

const Stack = createNativeStackNavigator();
export default function RootStack() {
  return (
    <Stack.Navigator>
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
    </Stack.Navigator>
  );
}
