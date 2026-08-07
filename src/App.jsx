import { useState } from 'react'
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native'

const styleApp = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#0c6bb0"
    },
    title: {
        textAlign: 'center',
        fontSize: 30,
        color: "white"
    },
    input: {
        borderWidth: 1,
        borderColor: '#150e0e',
        borderRadius: 15,
        paddingLeft: 10,
        width: '80%',
        height: 70,
        backgroundColor: "white",
        fontSize: 16,
        marginTop: 20
    },
    botao: {
        backgroundColor: '#c61111',
        width: '80%',
        height: 50,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20
    },
    resultado: {
        fontSize: 20,
        marginTop: 20,
        color: "white",
        fontWeight: 'bold'
    }
})

export default function App() {

    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [imc, setImc] = useState(null)
    const [idade, setIdade] = useState('')
    const [tipo, setTipo] = useState('')

    function calcular() {
        const pesoF = parseFloat(peso)
        const alturaF = parseFloat(altura)
        const idadeF = parseInt(idade)

        const rs = pesoF / (alturaF * alturaF)

        if (idadeF >= 20) {

            if (rs < 18.5) {
                setTipo("Adulto - Abaixo do peso")
            } else if (rs < 25) {
                setTipo("Adulto - Peso normal")
            } else if (rs < 30) {
                setTipo("Adulto - Sobrepeso")
            } else {
                setTipo("Adulto - Obesidade")
            }


        } else if (idadeF >= 2 && idadeF <= 19) {

            setTipo('Criança')

        } else {
            setTipo("Digite uma idade válida.")
            return
        }

        setImc(rs.toFixed(2))
    }

    function limpar() {
        setPeso('')
        setAltura('')
        setIdade('')
        setImc(null)
        setTipo('')
    }
    return (
        <View style={styleApp.container}>
            <Text style={styleApp.title}>Aplicativo para calcular {"\n"}IMC</Text>

            <TextInput style={styleApp.input} value={peso} onChangeText={setPeso} placeholder='Peso' keyboardType='numeric' />
            <TextInput style={styleApp.input} value={altura} onChangeText={setAltura} placeholder='Altura' keyboardType='numeric' />

            <TextInput style={styleApp.input} value={idade} onChangeText={setIdade} placeholder='Idade' keyboardType='numeric' />

            <TouchableOpacity style={styleApp.botao} onPress={calcular}>
                <Text style={styleApp.title}>Calcular</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styleApp.botao} onPress={limpar}>
                <Text style={styleApp.title}>Limpar</Text>
            </TouchableOpacity>

            {imc && <Text style={styleApp.resultado}>{imc}</Text>}
            {imc && <Text style={styleApp.resultado}>{tipo}</Text>}
        </View>
    )
}