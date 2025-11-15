import React from 'react'
import { StyleSheet, Text, View } from 'react-native';
import type { RootStackParamList } from '../types/navigation';
import type { StackScreenProps } from '@react-navigation/stack';

type Props = StackScreenProps<RootStackParamList,'Home'>

export default function HomeScreen({ navigation } : Props) {
  return (
    <View style={styles.container}>
      <Text>HomeScreen</Text>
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