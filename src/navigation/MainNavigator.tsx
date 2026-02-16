import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DashboardScreen } from '../features/dashboard/screens/DashboardScreen';
import { ClassroomScreen } from '../features/classroom/screens/ClassroomScreen';

/**
 * Main Stack Navigator
 * Handles authenticated user flow
 */

export type MainStackParamList = {
  Dashboard: undefined;
  Classroom: undefined;
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Classroom" component={ClassroomScreen} />
    </Stack.Navigator>
  );
};
