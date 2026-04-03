#!/bin/bash
set -euo pipefail

GREEN='\033[0;32m'
CYAN='\033[0;36m'
RED='\033[0;31m'
RESET='\033[0m'

info() { echo -e "${CYAN}ℹ${RESET} $1"; }
success() { echo -e "${GREEN}✓${RESET} $1"; }
error() { echo -e "${RED}✗${RESET} $1"; }

command_exists() { command -v "$1" &> /dev/null; }

check_node() {
    if ! command_exists node; then
        error "Node.js not found. Install v20+"
        exit 1
    fi
    NODE_VERSION=$(node --version | sed 's/v//')
    info "Node.js $NODE_VERSION"
}

check_pnpm() {
    if ! command_exists pnpm; then
        error "pnpm not found. Install: npm install -g pnpm"
        exit 1
    fi
    info "pnpm $(pnpm --version)"
}

setup_git_hooks() {
    mkdir -p .git/hooks
    cat > .git/hooks/pre-commit << 'EOF'
#!/bin/sh
pnpm lint && pnpm type-check
EOF
    chmod +x .git/hooks/pre-commit
    success "Git pre-commit hook installed."
}

install_deps() {
    info "Installing dependencies..."
    pnpm install
    success "Dependencies installed."
}

build_all() {
    info "Building all packages..."
    pnpm run build
    success "Build complete."
}

run_tests() {
    info "Running tests..."
    pnpm test
    success "Tests passed."
}

create_env() {
    if [ ! -f .env ]; then
        cat > .env << 'EOF'
NODE_ENV=development
VITE_APP_VERSION=0.1.0
EOF
        success ".env created."
    fi
}

main() {
    echo "🚀 Setting up salary-calculator-am..."
    check_node
    check_pnpm
    setup_git_hooks
    install_deps
    build_all
    run_tests
    create_env
    success "Setup complete. Run 'pnpm dev' to start."
}

main "$@"