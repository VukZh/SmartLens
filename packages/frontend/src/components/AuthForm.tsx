import { useAuthStore } from "../store/authStore.ts";
import { useLoginMutation, useRegisterMutation, LoginMutation, RegisterMutation } from "../generated/graphql.ts";
import { useForm } from "@mantine/form";
import { Container, Paper, PasswordInput, TextInput, Title, Text, Button, Group, Anchor } from "@mantine/core";
import { useState } from "react";

export function AuthForm() {

  const [type, setType] = useState<'login'|'register'>('login')

  const setAuth = useAuthStore(state => state.setAuth)
  const [login, loginStatus] = useLoginMutation()
  const [register, registerStatus] = useRegisterMutation()

  const loading = loginStatus.loading || registerStatus.loading
  const error = loginStatus.error || registerStatus.error

  const form = useForm({
    initialValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
    validate: {
      email: (value) => (/^\S+@\S+\.\S+$/).test(value) ? null : 'Invalid email',
      password: (value) => value.length < 6 ? 'Password must be at least 6 characters long' : null,
      confirmPassword: (value, values) => type === 'register' && value !== values.password ? 'Passwords do not match' : null
    }

  })

  const handleAuth = async (values: typeof form.values) => {

    const input = {
      email: values.email,
      password: values.password,
    }

    if (type === 'login') {
      await login({
        variables: {input},
        onCompleted: (data: LoginMutation) => {
          if (data.login) {
            setAuth(data.login.user, data.login.accessToken, data.login.refreshToken)
          }
        }
      })
    } else {
      await register({
        variables: {input},
        onCompleted: (data: RegisterMutation) => {
          if (data.register) {
            setAuth(data.register.user, data.register.accessToken, data.register.refreshToken)
          }
        }
      })
    }
  }

  return (
    <Container size="xs" my="md">
      <Title ta="center" fw={900}>
        SmartLens
      </Title>
      <Text c='dimmed' size="sm" ta="center" mt="md">
        {type === 'login' ? 'Sign in to your account' : 'Create a new account'}
      </Text>
      <Paper withBorder shadow="md" p="md" mt="md" radius="md">
        <form onSubmit={form.onSubmit(handleAuth)}>
          <TextInput label="Email" placeholder="Email" required {...form.getInputProps('email')} />
          <PasswordInput label="Password" placeholder="Password" required {...form.getInputProps('password')} />

          {
            type === 'register' && (
              <PasswordInput label="Confirm Password" placeholder="Confirm Password"
                             required {...form.getInputProps('confirmPassword')} />
            )
          }

          {error && <Text c='red' size="sm" mt='xs'>{error.message}</Text>}

          <Group justify="space-between" mt="xl">
            <Anchor component='button' type='button' c='dimmed'
                    onClick={() => setType(type === 'login' ? 'register' : 'login')} size='xs'>
              {type === 'login' ? 'Don\'t have an account?' : 'Already have an account?'}

            </Anchor>

          </Group>

          <Button fullWidth mt="md" type="submit" loading={loading}>
            {type === 'login' ? 'Sign In' : 'Register'}
          </Button>
        </form>
      </Paper>
    </Container>
  )

}
