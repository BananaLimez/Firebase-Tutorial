import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert} from "react-native";
import {signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useRouter } from "expo-router";

export default function SignUpScreen() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignIn = async () => {
        if (!email || !password) {
        return Alert.alert("Missing Info", "Please fill in all fields.");
        }

        try {
        setLoading(true);
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log("✅ User created:", user.email);
        Alert.alert("Success", `Welcome ${user.email}!`);
        // You can navigate to another screen here
        router.push('/todo')
        } catch (error) {
        console.error(error);
        Alert.alert("Signup Error", error.message);
        } finally {
        setLoading(false);
        }
    };

    return (
    <View>
        <Text>Create an Account</Text>

        <TextInput
            placeholder="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
        />

        <TextInput
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
        />

        <TouchableOpacity
            onPress={handleSignIn}
            disabled={loading}
        >
            <Text>
            {loading ? "Signing in..." : "Sign In"}
            </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
            <Text>
            Don't have an account? Sign Up
            </Text>
        </TouchableOpacity>
    </View>
    );
}