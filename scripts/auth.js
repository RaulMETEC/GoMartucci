// Estado da aplicação
let currentUser = null;
let isRegistering = false;

// Elementos do DOM
const authModal = document.getElementById('auth-modal');
const authForm = document.getElementById('auth-form');
const authModalTitle = document.getElementById('auth-modal-title');
const nameField = document.getElementById('name-field');
const switchText = document.getElementById('switch-text');
const switchModeBtn = document.getElementById('switch-mode');
const userBtn = document.getElementById('user-btn');

// Alternar entre login e registro
function toggleAuthMode() {
    isRegistering = !isRegistering;
    
    if (isRegistering) {
        authModalTitle.textContent = 'Criar Conta';
        nameField.style.display = 'block';
        switchText.innerHTML = 'Já tem uma conta? <button type="button" id="switch-mode">Entrar</button>';
        document.querySelector('#auth-form button[type="submit"]').textContent = 'Cadastrar';
    } else {
        authModalTitle.textContent = 'Entrar';
        nameField.style.display = 'none';
        switchText.innerHTML = 'Não tem uma conta? <button type="button" id="switch-mode">Cadastre-se</button>';
        document.querySelector('#auth-form button[type="submit"]').textContent = 'Entrar';
    }
    
    // Reatribuir o event listener ao novo botão
    document.getElementById('switch-mode').addEventListener('click', toggleAuthMode);
}

// Manipular envio do formulário
function handleAuthSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const submitBtn = document.querySelector('#auth-form button[type="submit"]');
    
    // Desabilitar botão durante o envio
    submitBtn.disabled = true;
    submitBtn.textContent = isRegistering ? 'Cadastrando...' : 'Entrando...';
    
    if (isRegistering) {
        const name = document.getElementById('name').value.trim();
        registerUser(name, email, password, submitBtn);
    } else {
        loginUser(email, password, submitBtn);
    }
}

// Registrar usuário
function registerUser(name, email, password, submitBtn) {
    // Validação básica
    if (!name || !email || !password) {
        alert('Por favor, preencha todos os campos.');
        resetSubmitButton(submitBtn);
        return;
    }

    if (password.length < 6) {
        alert('A senha deve ter pelo menos 6 caracteres.');
        resetSubmitButton(submitBtn);
        return;
    }

    const formData = new FormData();
    formData.append('action', 'register');
    formData.append('nome', name);
    formData.append('email', email);
    formData.append('senha', password);

    console.log('Enviando dados de registro:', {
        action: 'register',
        nome: name,
        email: email,
        senha: '[oculta]'
    });

    fetch('auth.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        console.log('Status da resposta:', response.status);
        
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
        }
        
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            return response.text().then(text => {
                console.error('Resposta não é JSON:', text);
                throw new Error('Resposta do servidor não é JSON válido');
            });
        }
        
        return response.json();
    })
    .then(data => {
        console.log('Resposta do servidor:', data);
        
        if (data.status === 'success') {
            currentUser = { 
                name: data.nome, 
                email: email 
            };
            alert(data.message);
            closeAuthModal();
            updateUIAfterAuth();
        } else {
            alert('Erro: ' + (data.message || 'Erro desconhecido'));
        }
        resetSubmitButton(submitBtn);
    })
    .catch(error => {
        console.error('Erro detalhado:', error);
        
        let errorMessage = 'Erro de conexão com o servidor';
        
        if (error.message.includes('Erro HTTP:')) {
            errorMessage = 'Erro no servidor: ' + error.message;
        } else if (error.message.includes('JSON')) {
            errorMessage = 'Erro na resposta do servidor. Verifique se os arquivos PHP estão funcionando corretamente.';
        } else if (error.message.includes('Failed to fetch')) {
            errorMessage = 'Erro de conexão. Verifique se o servidor web está rodando.';
        }
        
        alert(errorMessage);
        resetSubmitButton(submitBtn);
    });
}

// Login
function loginUser(email, password, submitBtn) {
    if (!email || !password) {
        alert('Por favor, preencha todos os campos.');
        resetSubmitButton(submitBtn);
        return;
    }

    const formData = new FormData();
    formData.append('action', 'login');
    formData.append('email', email);
    formData.append('senha', password);

    console.log('Enviando dados de login:', {
        action: 'login',
        email: email,
        senha: '[oculta]'
    });

    fetch('auth.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        console.log('Status da resposta:', response.status);
        
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
        }
        
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            return response.text().then(text => {
                console.error('Resposta não é JSON:', text);
                throw new Error('Resposta do servidor não é JSON válido');
            });
        }
        
        return response.json();
    })
    .then(data => {
        console.log('Resposta do servidor:', data);
        
        if (data.status === 'success') {
            currentUser = { 
                name: data.nome, 
                email: email 
            };
            alert(data.message + ', ' + data.nome + '!');
            closeAuthModal();
            updateUIAfterAuth();
        } else {
            alert('Erro: ' + (data.message || 'Erro desconhecido'));
        }
        resetSubmitButton(submitBtn);
    })
    .catch(error => {
        console.error('Erro detalhado:', error);
        
        let errorMessage = 'Erro de conexão com o servidor';
        
        if (error.message.includes('Erro HTTP:')) {
            errorMessage = 'Erro no servidor: ' + error.message;
        } else if (error.message.includes('JSON')) {
            errorMessage = 'Erro na resposta do servidor. Verifique se os arquivos PHP estão funcionando corretamente.';
        } else if (error.message.includes('Failed to fetch')) {
            errorMessage = 'Erro de conexão. Verifique se o servidor web está rodando.';
        }
        
        alert(errorMessage);
        resetSubmitButton(submitBtn);
    });
}

// Resetar botão de submit
function resetSubmitButton(submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = isRegistering ? 'Cadastrar' : 'Entrar';
}

// Logout
function logout() {
    fetch('logout.php', {
        method: 'POST'
    })
    .then(response => response.json())
    .then(data => {
        currentUser = null;
        alert('Logout realizado com sucesso!');
        updateUIAfterAuth();
    })
    .catch(error => {
        console.error('Erro no logout:', error);
        currentUser = null;
        updateUIAfterAuth();
    });
}

// Fechar modal de autenticação
function closeAuthModal() {
    authModal.style.display = 'none';
    authForm.reset();
}

// Abrir modal de autenticação
function openAuthModal() {
    authModal.style.display = 'flex';
}

// Atualizar UI após autenticação
function updateUIAfterAuth() {
    if (currentUser) {
        userBtn.innerHTML = '👤 ' + currentUser.name;
        userBtn.onclick = logout;
    } else {
        userBtn.innerHTML = '👤';
        userBtn.onclick = openAuthModal;
    }
}

// Verificar se usuário está logado (ao carregar a página)
function checkAuthStatus() {
    fetch('check_auth.php')
    .then(response => response.json())
    .then(data => {
        if (data.authenticated) {
            currentUser = {
                name: data.user_nome,
                email: data.user_email || 'N/A'
            };
            updateUIAfterAuth();
        }
    })
    .catch(error => {
        console.error('Erro ao verificar autenticação:', error);
    });
}

// Inicializar eventos de autenticação
document.addEventListener('DOMContentLoaded', function() {
    // Verificar se usuário está logado
    checkAuthStatus();
    
    // Event listeners
    userBtn.addEventListener('click', function() {
        if (currentUser) {
            logout();
        } else {
            openAuthModal();
        }
    });
    
    document.getElementById('close-auth-modal').addEventListener('click', closeAuthModal);
    switchModeBtn.addEventListener('click', toggleAuthMode);
    authForm.addEventListener('submit', handleAuthSubmit);
    
    // Fechar modal ao clicar fora dele
    authModal.addEventListener('click', function(e) {
        if (e.target === authModal) {
            closeAuthModal();
        }
    });
});