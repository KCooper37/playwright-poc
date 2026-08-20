<?php
declare(strict_types=1);

namespace App\Controller;

class UsersController extends AppController
{
    public function login()
    {
        $this->request->allowMethod(['post']);
        
        $data = $this->request->getData();
        $username = $data['username'] ?? '';
        $password = $data['password'] ?? '';

        $users = $this->fetchTable('Users');
        $user = $users->find()->where(['username' => $username, 'password' => $password])->first();

        if ($user) {
            $session = $this->request->getSession();
            $session->write('Auth.User', $user);
            return $this->response->withType('application/json')
                ->withStringBody(json_encode(['status' => 'success', 'user' => $user]));
        }

        return $this->response->withType('application/json')
            ->withStatus(401)
            ->withStringBody(json_encode(['status' => 'error', 'message' => 'Invalid credentials']));
    }

    public function logout()
    {
        $this->request->allowMethod(['post', 'get']);
        $this->request->getSession()->destroy();
        return $this->response->withType('application/json')
            ->withStringBody(json_encode(['status' => 'success', 'message' => 'Logged out']));
    }
}
