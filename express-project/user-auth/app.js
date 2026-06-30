import express from 'express';
import bcrypt from 'bcrypt';

const app = express();
const port = 3000;

// In-memory database
const users = [];

app.use(express.json());

app.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const findUser = users.find(
            (data) => data.email === email
        );

        if (findUser) {
            return res.status(400).send({
                message: "User already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Store user
        users.push({
            email,
            password: hashedPassword
        });
        console.log(users);
        res.status(201).send({
            message: "User registered successfully"
        });

    } catch (error) {
        res.status(500).send({
            message: error.message
        });
    }
});

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const findUser = users.find(
            (data) => data.email === email
        );

        if (!findUser) {
            return res.status(400).send({
                message: "Wrong email or password"
            });
        }

        // Compare password
        const passwordMatch = await bcrypt.compare(
            password,
            findUser.password
        );

        if (passwordMatch) {
            res.status(200).send({
                message: "Logged in successfully!"
            });
        } else {
            res.status(400).send({
                message: "Wrong email or password"
            });
        }

    } catch (error) {
        res.status(500).send({
            message: "Internal server error"
        });
    }
});


app.listen(port, () => {
    console.log('Server is running on port 3000');
});