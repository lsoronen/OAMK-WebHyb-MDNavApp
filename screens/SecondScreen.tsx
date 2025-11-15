import { StyleSheet, View, Text } from 'react-native'
import React from 'react'
import type { RootStackParamList } from '../types/navigation';
import type { StackScreenProps } from '@react-navigation/stack';

type Props = StackScreenProps<RootStackParamList,'SecondScreen'>;

export default function SecondScreen({ navigation } : Props) {
  return (
    <View style={styles.container}>
      <Text>SecondScreen</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});