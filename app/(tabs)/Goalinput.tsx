import React, { useState } from 'react';
import { Button, Image, Modal, StyleSheet, TextInput, View } from 'react-native';

interface GoalInputProps {
  isVisible: boolean;
  onAddGoal: (goal: string) => void;
  onClose: () => void;
}

export function GoalInput(props: GoalInputProps) {
  const [goalText, setGoalText] = useState<string>('');

  function GoalInputHandler(text: string): void {
    setGoalText(text);
  }

  function addGoalHandler(): void {
    if (goalText.trim().length === 0) {
      return;
    }
    props.onAddGoal(goalText);
    props.onClose();
    setGoalText('');
  }

  return (
    <Modal visible={props.isVisible} animationType="slide">
      <View style={styles.inputcontainer}>
        <Image style={styles.image} source={require('../../assets/images/images/Goalnew.png')} />

        <TextInput
        value={goalText}
        onChangeText={GoalInputHandler}
        style={styles.textInput}
        placeholder="Type your goals"
        />
        <View style={styles.buttonContainer}>
          
          <View style={styles.button}>
            <Button color="#e21919bb" title='Cancel' onPress={props.onClose}/>
          </View>
          <View style={styles.button}>
            <Button color="#d62fe6bb" onPress={addGoalHandler} title="Add Goal"/>
          </View>
        </View>     
      </View>
    </Modal>
    
  );
}

const styles = StyleSheet.create({
  inputcontainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingBottom: 24,
    borderBottomColor: '#ffffff',
    flex: 1,
    padding: 16,
    backgroundColor: '#720b8bf3',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#fff7f7',
    width: '100%',
    padding: 8,
    
    borderRadius: 7,
    backgroundColor: '#e7b9f1f3',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 16, 
  },
  button: {
    width: 100,
    marginHorizontal: 8,
  },
  image: {
    width: 100,
    height: 100,
    margin: 20,
  },
});