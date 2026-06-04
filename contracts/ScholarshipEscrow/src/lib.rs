#![no_std]

use soroban_sdk::{contract, contractevent, contractimpl, contracttype, token, Address, BytesN, Env, String};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct ScholarshipProgram {
    pub funder: Address,
    pub asset: Address,
    pub total_budget: i128,
    pub committed_budget: i128,
    pub released_budget: i128,
    pub rules_hash: BytesN<32>,
    pub created_ledger: u32,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct StudentAward {
    pub student_wallet: Address,
    pub school_wallet: Address,
    pub total_award: i128,
    pub released_amount: i128,
    pub latest_milestone: String,
    pub appeal_open: bool,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    Program(BytesN<32>),
    Award(BytesN<32>, Address),
    Appeal(BytesN<32>, Address),
    Nullifier(BytesN<32>),
}

#[contractevent(topics = ["program_created"])]
pub struct ProgramCreatedEvent {
    pub program_id: BytesN<32>,
    pub funder: Address,
    pub total_budget: i128,
}

#[contractevent(topics = ["tranche_released"])]
pub struct TrancheReleasedEvent {
    pub program_id: BytesN<32>,
    pub student_wallet: Address,
    pub amount: i128,
}

#[contract]
pub struct ScholarshipEscrow;

#[contractimpl]
impl ScholarshipEscrow {
    pub fn __constructor(env: Env, admin: Address) {
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    pub fn create_program(
        env: Env,
        funder: Address,
        program_id: BytesN<32>,
        asset: Address,
        total_budget: i128,
        rules_hash: BytesN<32>,
    ) -> ScholarshipProgram {
        funder.require_auth();
        let program = ScholarshipProgram {
            funder: funder.clone(),
            asset,
            total_budget,
            committed_budget: 0,
            released_budget: 0,
            rules_hash,
            created_ledger: env.ledger().sequence(),
        };
        env.storage().persistent().set(&DataKey::Program(program_id.clone()), &program);
        ProgramCreatedEvent { program_id, funder, total_budget }.publish(&env);
        program
    }

    pub fn enroll_student(
        env: Env,
        funder: Address,
        program_id: BytesN<32>,
        student_wallet: Address,
        school_wallet: Address,
        total_award: i128,
    ) -> StudentAward {
        funder.require_auth();
        let mut program: ScholarshipProgram = env.storage().persistent().get(&DataKey::Program(program_id.clone())).unwrap();
        program.committed_budget += total_award;
        if program.committed_budget > program.total_budget {
            panic!("budget exceeded")
        }
        let award = StudentAward {
            student_wallet: student_wallet.clone(),
            school_wallet,
            total_award,
            released_amount: 0,
            latest_milestone: String::from_str(&env, "enrolled"),
            appeal_open: false,
        };
        env.storage().persistent().set(&DataKey::Program(program_id.clone()), &program);
        env.storage().persistent().set(&DataKey::Award(program_id, student_wallet), &award);
        award
    }

    pub fn release_tranche(
        env: Env,
        admin: Address,
        program_id: BytesN<32>,
        student_wallet: Address,
        school_wallet: Address,
        student_amount: i128,
        school_amount: i128,
        milestone: String,
    ) -> StudentAward {
        admin.require_auth();
        let mut program: ScholarshipProgram = env.storage().persistent().get(&DataKey::Program(program_id.clone())).unwrap();
        let mut award: StudentAward = env.storage().persistent().get(&DataKey::Award(program_id.clone(), student_wallet.clone())).unwrap();
        let total_release = student_amount + school_amount;
        if award.released_amount + total_release > award.total_award {
            panic!("award exceeded")
        }
        let token_client = token::Client::new(&env, &program.asset);
        token_client.transfer(&admin, &student_wallet, &student_amount);
        token_client.transfer(&admin, &school_wallet, &school_amount);
        award.released_amount += total_release;
        award.latest_milestone = milestone;
        program.released_budget += total_release;
        env.storage().persistent().set(&DataKey::Program(program_id.clone()), &program);
        env.storage().persistent().set(&DataKey::Award(program_id.clone(), student_wallet.clone()), &award);
        TrancheReleasedEvent { program_id, student_wallet, amount: total_release }.publish(&env);
        award
    }

    pub fn open_appeal(env: Env, student_wallet: Address, program_id: BytesN<32>, reason_hash: BytesN<32>) {
        student_wallet.require_auth();
        let mut award: StudentAward = env.storage().persistent().get(&DataKey::Award(program_id.clone(), student_wallet.clone())).unwrap();
        award.appeal_open = true;
        env.storage().persistent().set(&DataKey::Award(program_id.clone(), student_wallet.clone()), &award);
        env.storage().persistent().set(&DataKey::Appeal(program_id, student_wallet), &reason_hash);
    }

    pub fn register_zk_nullifier(env: Env, subject: Address, nullifier: BytesN<32>) {
        subject.require_auth();
        if env.storage().persistent().has(&DataKey::Nullifier(nullifier.clone())) {
            panic!("nullifier already used")
        }
        env.storage().persistent().set(&DataKey::Nullifier(nullifier), &true);
    }
}
