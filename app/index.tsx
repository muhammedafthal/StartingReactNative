import { StyleSheet, TextInput, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.conatiner}>
      <TextInput style={{borderWidth: 1, height: 25, borderColor: 'gray'}} placeholder="Enter your name"/>
    </View>
  );
}

const styles = StyleSheet.create({
  conatiner: {
    flex: 1,
    backgroundColor:'#F5F5DC',
    justifyContent: "center",
    alignItems: "center",
  }
})
