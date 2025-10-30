import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert} from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useRouter } from "expo-router";

export default function SignUpScreen() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignUp = async () => {
        if (!email || !password) {
        return Alert.alert("Missing Info", "Please fill in all fields.");
        }

        if (password !== confirmPassword) {
        return Alert.alert("Password Error", "Passwords do not match!");
        }

        try {
        setLoading(true);
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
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

        <TextInput
            placeholder="Confirm Password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
            onPress={handleSignUp}
            disabled={loading}
        >
            <Text>
            {loading ? "Creating..." : "Sign Up"}
            </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/(auth)/signin")}>
            <Text>
            Already have an account? Sign In
            </Text>
        </TouchableOpacity>
    </View>
    );
}