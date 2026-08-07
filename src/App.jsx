import { View, Text, StyleSheet, TextInput } from 'react-native'

const styleApp = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "purple"
    },
    title: {
        textAlign: 'center',
        fontSize: 30,
        color: "white"
    },
    input: {
        borderWidth: 1,
        borderColor: 'green',
        borderRadius: 5,
        width: '80%',
        height: 70,
        backgroundColor: "white",
        fontSize: 16,
        marginTop: 20
    }
})

export default function App() {

    return (
        <View style={styleApp.container}>
            <Text style={styleApp.title}>Aplicativo para calcular {"\n"}IMC</Text>

            <TextInput style={styleApp.input} placeholder='Peso' keyboardType='numeric'></TextInput>
        </View>
    )
}