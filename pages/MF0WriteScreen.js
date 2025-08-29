import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    BackHandler,
    StyleSheet,
    NativeEventEmitter,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GcNfcModule } from 'react-native-cardsdk';
const nfcEmitter = new NativeEventEmitter(GcNfcModule);

export default function MF0WriteScreen({ goBack }) {
    const [inputData, setInputData] = useState('');
    const [error, setError] = useState('');
    const [writeResult, setWriteResult] = useState('');

    useEffect(() => {
        GcNfcModule.init();
        
        const subReady = nfcEmitter.addListener('Nfc_ready', (event) => {
            setError('');
        });

        const subResult = nfcEmitter.addListener('Nfc_Write_res', (event) => {
           if (event.result) {
	        setWriteResult('Write completed successfully.');
	        setError('');
	      } else {
	        setError('Write failed');
	        setWriteResult('');
	      }
    	});

        const subError = nfcEmitter.addListener('Nfc_error', (event) => {
            setError(event.message);
            setWriteResult('');
        });

        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            if (goBack) {
                goBack();
                return true;
            }
            return false;
        });

        return () => {            
            subReady.remove();
            subResult.remove();
            subError.remove();
            backHandler.remove();            
        };
    }, [goBack]);

    const onStartWrite = () => {
        setWriteResult('');
        GcNfcModule.GcWriteMF0ALL(inputData);
    };

    return (
        <View style={styles.container}>
            {/* Back button */}
            <TouchableOpacity
                onPress={goBack}
                style={styles.backButton}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
                <Icon name="arrow-back" size={24} color="#007AFF" />
                <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>

            {/* Title */}
            <Text style={styles.title}>Write Ultralight Card</Text>

            {/* Tip */}
            <Text style={styles.tip}>
                Position the NFC card on the right and input the data.
            </Text>

            {/* Input label */}
            <TextInput
                style={styles.input}
                value={inputData}
                onChangeText={setInputData}
                placeholder="Enter data to write"
                multiline
                placeholderTextColor="#999"
            />

            {/* Write button */}
            <TouchableOpacity style={styles.button} onPress={onStartWrite} activeOpacity={0.8}>
                <Text style={styles.buttonText}>Write</Text>
            </TouchableOpacity>

            {/* Success message */}
            {writeResult ? (
                <View style={styles.messageContainer}>
                    <Icon name="check-circle" size={20} color="green" />
                    <Text style={[styles.messageText, { color: 'green' }]}>{writeResult}</Text>
                </View>
            ) : null}

            {/* Error message */}
            {error ? (
                <View style={styles.messageContainer}>
                    <Icon name="error" size={20} color="red" />
                    <Text style={[styles.messageText, { color: 'red' }]}>Error: {error}</Text>
                </View>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        padding: 20,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    backText: {
        marginLeft: 6,
        color: '#007AFF',
        fontSize: 16,
        fontWeight: '600',
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#007AFF',
        marginBottom: 10,
    },
    tip: {
        fontSize: 16,
        color: '#555',
        marginBottom: 30,
    },
    label: {
        fontSize: 16,
        color: '#111',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#007AFF',
        paddingHorizontal: 12,  
        paddingVertical: 10,    
        fontSize: 16,
        color: '#000',
        minHeight: 60,          
        textAlignVertical: 'top',
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    button: {
        backgroundColor: '#007AFF',
        borderRadius: 12,
        paddingVertical: 8,    
        paddingHorizontal: 26, 
        alignSelf: 'flex-end',  
        marginTop: 18,          
        shadowColor: '#007AFF',
        shadowOpacity: 0.3,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 4 },
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
    messageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 18,
    },
    messageText: {
        marginLeft: 8,
        fontSize: 16,
    },
});

