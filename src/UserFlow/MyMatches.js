import { View, StyleSheet, Text } from 'react-native';
import React from 'react';
import Header from '../Common/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

const MyMatches = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Header title='My Matches' />

      <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 50 }}>
        <Text>My Matches</Text>
      </View>
    </SafeAreaView>
  )
}
export default MyMatches;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});