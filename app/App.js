import { NavigationContainer } from "@react-navigation/native";
import RootStack from "./navigators/RootStack";
import { ApolloProvider } from "@apollo/client/react";
import client from "./config/apollo";
import AuthContextProvider from "./contexts/AuthContext";

export default function App() {
  return (
    <AuthContextProvider>
      <ApolloProvider client={client}>
        <NavigationContainer>
          <RootStack />
        </NavigationContainer>
      </ApolloProvider>
    </AuthContextProvider>
  );
}
