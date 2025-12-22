import { Stack } from 'expo-router';
import React from 'react';
import { Platform, Text, TextInput } from 'react-native';

const patchText = () => {
  const oldRender = (Text as any).render;
  (Text as any).render = function (...args: any) {
    const origin = oldRender.call(this, ...args);
    return React.cloneElement(origin, {
      allowFontScaling: false,
      maxFontSizeMultiplier: 1,
    });
  };
};

const patchTextInput = () => {
  const oldRender = (TextInput as any).render;
  (TextInput as any).render = function (...args: any) {
    const origin = oldRender.call(this, ...args);
    return React.cloneElement(origin, {
      allowFontScaling: false,
      maxFontSizeMultiplier: 1,
    });
  };
};

patchText();
patchTextInput();

export default function RootLayout() {
  return (
    <Stack 
      screenOptions={{ 
        headerTitleAlign: 'center',
        headerStyle: { 
          backgroundColor: '#fff',
        },
        headerShadowVisible: false, 
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: 'bold',
          ...Platform.select({
            ios: { allowFontScaling: false },
            android: { allowFontScaling: false },
          }),
        },
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Schedule Input',
        }} 
      />
      <Stack.Screen 
        name="schedule" 
        options={{ 
          title: 'Work Schedule', 
          headerShown: true,
        }} 
      />
    </Stack>
  );
}