import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function cal() {
    const router = useRouter()
    const [side, setSide] = useState(0)
    const [area, setArea] = useState(0)
    

     function CalArea() {
        var result = side * side
        setArea(result)
     }

  return (
    <SafeAreaView style = {{gap: 7}}>
        <Text>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
        <Text>ขนาดของด้าน : {side}, พื้นที่สี่เหลี่ยมจัตุรัส : {area}</Text>
        <TextInput 
            style={{borderWidth : 1}} 
            placeholder='กรอกขนาดของด้าน'
            value={side.toString()}
            onChangeText={(e) => setSide(Number(e))} 
        />
      <Button title='คำนวณ' onPress={() => CalArea()}/>
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
    </SafeAreaView>
  )
}