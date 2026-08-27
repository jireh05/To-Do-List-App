import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { GoalInput } from './GoalInput';


export default function HomeScreen() {
  
  const [goals, setGoals] = useState<string[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);


  

  function addGoalHandler(goalText: string) {

    setGoals((currentGoals) => [...currentGoals, goalText]);

  }

  function deleteItem(index: number){
    const newGoals =goals.filter((el, i) => i !== index);
    setGoals(newGoals);

  }

  function startAddGoalHandler() {
    setIsModalVisible(true);
  }

  function closeGoalHandler() {
    setIsModalVisible(false);
  }
  
	return (
    <>
    <StatusBar  style='light'/>
		<View style={styles.appcontainer}>
      <Button title="Add NewGoal" color="#dc84ff" onPress={() => startAddGoalHandler()} />
        <GoalInput onClose={closeGoalHandler} isVisible={isModalVisible} onAddGoal={addGoalHandler} />
        <View style={styles.goalscontainer}>
          <FlatList
          data={goals}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => <GoalItem text={item} onDelete={() => deleteItem(index)} />}
        />
      </View>
    
    </View>
    
    
    </>
    
    );}

function GoalItem({ text, onDelete }: { text: string; onDelete: () => void }) {
  return (
    <Pressable
      onPress={onDelete}
      style={({ pressed }) => [styles.goalItem, pressed && styles.pressedItem]}
      android_ripple={{ color: '#210644' }}
    >
      <Text style={styles.goalText}>{text}</Text>
    </Pressable>
  );

const styles = StyleSheet.create({
  appcontainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#520266f3',
  },
  
  goalscontainer: {
    flex: 4,
  },
});
