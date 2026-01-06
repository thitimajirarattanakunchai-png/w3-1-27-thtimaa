import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {

    const router = useRouter()

  return (
    <SafeAreaView>
    <View style={{margin:5}}>
        <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส' onPress={() => router.navigate("/cal")} color="teal"/>
    </View>
    <View style={{margin:5}}>
        <Button title='คำนวณปริมาตรลูกบาศก์' onPress={() => router.navigate("/Nani")} color="pink"/>
    </View>

    </SafeAreaView>
    
   
  )
}