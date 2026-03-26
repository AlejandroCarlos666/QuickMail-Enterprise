"""Pruebas de flujo básico de clases de autenticación (pytest)."""

class User:
    def __init__(self, username: str, password: str):
        self.username = username
        self.password = password


class AuthService:
    def __init__(self):
        self.users = {}

    def register(self, username: str, password: str):
        if username in self.users:
            raise ValueError('Usuario ya registrado')
        self.users[username] = User(username, password)
        return True

    def login(self, username: str, password: str):
        user = self.users.get(username)
        if not user or user.password != password:
            raise ValueError('Credenciales inválidas')
        return f'token-{username}-xyz'


def test_register_login_flow():
    service = AuthService()
    assert service.register('testuser', 'password123')
    token = service.login('testuser', 'password123')
    assert token == 'token-testuser-xyz'


def test_login_failures():
    service = AuthService()
    service.register('testuser', 'password123')
    try:
        service.login('testuser', 'wrongpass')
        assert False, 'Expected error for wrong password'
    except ValueError as err:
        assert 'Credenciales inválidas' in str(err)
