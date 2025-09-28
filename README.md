# Steps
1. Install Solana CLI 

```
curl --proto '=https' --tlsv1.2 -sSfL https://solana-install.solana.workers.dev | bash
```

2. Restart the terminal or source zsh config file

```
source ~/.zshrc
```

3. Check the CLI installation

`solana config get`

4. Create new keypair

`solana-keygen new --force`

5. Check new keypair

`cat /Users/admin/.config/solana/id.json`

---

# Install

1. Phantom Extension
2. Backpack Extension

## Connect to localnet

1. start solana-test-validator
2. connect to localnet either from:
    1. solana explorer
    2. phantom  

---

# Run

1. airdrop

```
npm run build
node ./dist/index.js
```
---

# Creating Token

- For library reference, refer [here](https://www.npmjs.com/package/@solana/spl-token)

## Upgrading
- Upgrading from 0.2.0
    - There are no breaking changes from 0.2.0, only new functionality for Token-2022.
- Upgrading from 0.1.x
    - When upgrading from spl-token 0.1.x, you may see the following error in your code:

```
import {TOKEN_PROGRAM_ID, Token, AccountLayout} from '@solana/spl-token';
                          ^^^^^
SyntaxError: The requested module '@solana/spl-token' does not provide an export named 'Token'
```

- The @solana/spl-token library as of version 0.2.0 does not have the Token class. Instead the actions are split up and exported separately.

- To use the old version, install it with:

`npm install @solana/spl-token@0.1.8`

- Otherwise you can find documentation on how to use new versions on the SPL docs or Solana Cookbook.

---

# Hello World Program

- [Source Repo](https://github.com/solana-labs/example-helloworld/)
- [bpf to sbf issue](https://solana.stackexchange.com/questions/7971/cargo-build-bpf-no-such-command-solana)
- [Reference - Developing Programs in Rust](https://solana.com/docs/programs/rust)

---

# Reference Playlist

- [Link](https://www.youtube.com/playlist?list=PLVKLWop9wWA82pZoyylZD2VF2c7MR8_5I)
