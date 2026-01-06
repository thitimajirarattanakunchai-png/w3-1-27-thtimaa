import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Nani() {
    const router = useRouter()
    const [M, setM] = useState(0)
    const [area, setArea] = useState(0)

     function CalArea() {
        var result = M * M * M
        setArea(result)
     }

  return (
    <SafeAreaView style = {{gap: 7}}>
        <Text>คำนวณปริมาตรลูกบาศก์</Text>
        <Text>ขนาดลูกบาศกก์ : {M}, ปริมาตรลูกบาศก์ : {area}</Text>
        <TextInput 
            style={{borderWidth : 1}} 
            placeholder='กรอกขนาดของด้าน'
            value={M.toString()}
            onChangeText={(e) => setM(Number(e))} 
        />
      <Button title='คำนวณ' onPress={() => CalArea()}/>
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
    </SafeAreaView>
  )
}