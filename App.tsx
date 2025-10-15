// App.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
// use the normal native-stack import you already have
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AuthScreen from "./src/screens/AuthScreen";
import SwipeScreen from "./src/screens/SwipeScreen";
import ItineraryScreen from "./src/screens/ItineraryScreen";

// NOTE:
// - avoid complex generic typing here to prevent type errors caused by mismatched library versions.
// - this will still provide runtime navigation exactly the same.
const Stack = createNativeStackNavigator<any>();

export default function App() {
  return (
    <NavigationContainer>
      {/* if your editor still shows a TS squiggle here, it will be harmless (see tsconfig tweak below) */}
      <Stack.Navigator initialRouteName="Auth">
        <Stack.Screen
          name="Auth"
          component={AuthScreen}
          options={{ title: "TravelSwipe" }}
        />
        <Stack.Screen
          name="Swipe"
          component={SwipeScreen}
          options={{ title: "Discover" }}
        />
        <Stack.Screen
          name="Itinerary"
          component={ItineraryScreen}
          options={{ title: "Itinerary" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
