import { Pressable, StyleSheet, Text, View } from 'react-native';

interface GoalItemProps {
  text: string;
  onDelete: () => void;
}

export function GoalItem(props: GoalItemProps) {
  return (
    
      <View style={styles.goalItem}>
        <Pressable
          onPress={props.onDelete}
          //android_ripple={{ color: '#16eb0f' }}
          style={({ pressed }) => pressed && styles.pressedItem}
        >
          <Text style={styles.goalText}>{props.text}</Text>
        </Pressable>
      </View>
  )
}

const styles = StyleSheet.create({
  goalItem: {
    marginTop: 15,
    borderRadius: 6,
    backgroundColor: '#b60ff8',
  },
  goalText: {
    color: 'white',
    margin: 8,
    padding: 5,
  },
  pressedItem: {
    opacity: 0.5,
  },
});