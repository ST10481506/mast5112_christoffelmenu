// App.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./screens/HomeScreen";
import AddDishScreen from "./screens/AddDishScreen";
import FilterScreen from "./screens/FilterScreen";

export type RootStackParamList = {
  Home: undefined;
  AddDish: { setMenu: React.Dispatch<React.SetStateAction<any>> };
  Filter: { menu: any[] };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Christoffel Menu" }}
        />
        <Stack.Screen
          name="AddDish"
          component={AddDishScreen}
          options={{ title: "Add Menu Item" }}
        />
        <Stack.Screen
          name="Filter"
          component={FilterScreen}
          options={{ title: "Filter by Course" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
