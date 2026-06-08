// THAI GREEN NURSERY - LOGIN/REGISTER PAGE VIEW

export default function renderAuth(urlParams = {}) {
  const initialMode = urlParams.mode || 'login'; // login or register

  const isLoginMode = initialMode === 'login';

  return `
    <div class="container" style="padding: 60px 0; display: flex; justify-content: center; align-items: center; min-height: 70vh;">
      <div style="background-color: var(--white); border: 1px solid var(--border-light); border-radius: var(--border-radius); padding: 40px; width: 100%; max-width: 440px; box-shadow: var(--shadow-md);">
        
        <!-- Auth Header / Toggle Tabs -->
        <div style="display: flex; border-bottom: 2px solid var(--border-light); margin-bottom: 30px; justify-content: center; gap: 32px;">
          <h2 class="tab-header ${isLoginMode ? 'active' : ''}" id="auth-tab-login" data-mode="login" style="font-size: 1.35rem; padding-bottom: 12px; cursor: pointer;">Login</h2>
          <h2 class="tab-header ${!isLoginMode ? 'active' : ''}" id="auth-tab-register" data-mode="register" style="font-size: 1.35rem; padding-bottom: 12px; cursor: pointer;">Register</h2>
        </div>

        <!-- Login Form Panel -->
        <div id="auth-form-login-pane" class="${isLoginMode ? '' : 'hidden'}">
          <form id="auth-login-form" onsubmit="event.preventDefault();">
            <div class="form-group" style="margin-bottom: 18px;">
              <label>Email Address</label>
              <input type="email" class="form-control" id="login-email" placeholder="e.g. aditya@example.com" required>
            </div>
            
            <div class="form-group" style="margin-bottom: 24px; position: relative;">
              <label>Password</label>
              <div style="position: relative; display: flex; align-items: center;">
                <input type="password" class="form-control" id="login-password" style="width: 100%; padding-right: 40px;" placeholder="Enter your password" required>
                <button type="button" class="password-toggle-btn" style="position: absolute; right: 12px; color: var(--sage); background: none; border: none; cursor: pointer;" aria-label="Toggle password visibility"><i class="fa-regular fa-eye"></i></button>
              </div>
            </div>

            <button type="submit" class="btn btn-primary btn-full">Login Account <i class="fa-solid fa-arrow-right-to-bracket"></i></button>
          </form>
          
          <div style="margin-top: 20px; text-align: center; font-size: 0.85rem; color: var(--sage);">
            <p>Don't have an account? <a href="#auth?mode=register" style="color: var(--primary-emerald); font-weight: 600;">Create one here</a></p>
          </div>
        </div>

        <!-- Register Form Panel -->
        <div id="auth-form-register-pane" class="${!isLoginMode ? '' : 'hidden'}">
          <form id="auth-register-form" onsubmit="event.preventDefault();">
            <div class="form-group" style="margin-bottom: 18px;">
              <label>Full Name</label>
              <input type="text" class="form-control" id="register-name" placeholder="e.g. Aditya Verma" required>
            </div>

            <div class="form-group" style="margin-bottom: 18px;">
              <label>Email Address</label>
              <input type="email" class="form-control" id="register-email" placeholder="e.g. aditya@example.com" required>
            </div>
            
            <div class="form-group" style="margin-bottom: 18px;">
              <label>Password</label>
              <div style="position: relative; display: flex; align-items: center;">
                <input type="password" class="form-control" id="register-password" style="width: 100%; padding-right: 40px;" placeholder="Create strong password" minlength="6" required>
                <button type="button" class="password-toggle-btn" style="position: absolute; right: 12px; color: var(--sage); background: none; border: none; cursor: pointer;" aria-label="Toggle password visibility"><i class="fa-regular fa-eye"></i></button>
              </div>
            </div>

            <div class="form-group" style="margin-bottom: 24px;">
              <label>Confirm Password</label>
              <input type="password" class="form-control" id="register-confirm" placeholder="Repeat your password" minlength="6" required>
            </div>

            <button type="submit" class="btn btn-primary btn-full">Create Account <i class="fa-solid fa-user-plus"></i></button>
          </form>
          
          <div style="margin-top: 20px; text-align: center; font-size: 0.85rem; color: var(--sage);">
            <p>Already have an account? <a href="#auth?mode=login" style="color: var(--primary-emerald); font-weight: 600;">Login instead</a></p>
          </div>
        </div>

      </div>
    </div>
  `;
}
