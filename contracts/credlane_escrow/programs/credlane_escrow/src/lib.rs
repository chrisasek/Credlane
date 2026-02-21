use anchor_lang::prelude::*;

declare_id!("6bNb8WVRaNGRCEtTGupnGavnBvE3RHb2xJCqSLMsWmWh");

#[program]
pub mod credlane_escrow {
    use super::*;

    pub fn create_task(ctx: Context<CreateTask>) -> Result<()> {
        let task = &mut ctx.accounts.task;
        task.client = ctx.accounts.client.key();
        task.worker = ctx.accounts.worker.key();
        task.amount = ctx.accounts.escrow_vault.lamports();
        task.submitted = false;
        task.approved = false;
        Ok(())
    }

    pub fn submit_work(ctx: Context<SubmitWork>) -> Result<()> {
        let task = &mut ctx.accounts.task;
        require!(ctx.accounts.worker.key() == task.worker, CustomError::Unauthorized);
        task.submitted = true;
        Ok(())
    }

    pub fn approve_and_pay(ctx: Context<ApproveAndPay>) -> Result<()> {
        let task = &mut ctx.accounts.task;
        require!(ctx.accounts.client.key() == task.client, CustomError::Unauthorized);
        require!(task.submitted, CustomError::WorkNotSubmitted);

        **ctx.accounts.escrow_vault.to_account_info().try_borrow_mut_lamports()? -= task.amount;
        **ctx.accounts.worker.to_account_info().try_borrow_mut_lamports()? += task.amount;

        task.approved = true;
        Ok(())
    }
}

#[derive(Accounts)]
pub struct CreateTask<'info> {
    #[account(init, payer = client, space = 8 + Task::LEN)]
    pub task: Account<'info, Task>,

    /// CHECK: worker wallet
    pub worker: UncheckedAccount<'info>,

    #[account(mut)]
    pub client: Signer<'info>,

    #[account(mut)]
    pub escrow_vault: SystemAccount<'info>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct SubmitWork<'info> {
    #[account(mut)]
    pub task: Account<'info, Task>,
    pub worker: Signer<'info>,
}

#[derive(Accounts)]
pub struct ApproveAndPay<'info> {
    #[account(mut)]
    pub task: Account<'info, Task>,

    #[account(mut)]
    pub escrow_vault: SystemAccount<'info>,

    #[account(mut)]
    pub worker: SystemAccount<'info>,

    pub client: Signer<'info>,
}

#[account]
pub struct Task {
    pub client: Pubkey,
    pub worker: Pubkey,
    pub amount: u64,
    pub submitted: bool,
    pub approved: bool,
}

impl Task {
    const LEN: usize = 32 + 32 + 8 + 1 + 1;
}

#[error_code]
pub enum CustomError {
    #[msg("Unauthorized action")]
    Unauthorized,
    #[msg("Work has not been submitted")]
    WorkNotSubmitted,
}
