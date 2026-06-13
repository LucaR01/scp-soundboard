<script lang="ts">
    let { message, onclose, autoClose = true, displayTime = 5000 }: { message: string, onclose: () => void, autoClose?: boolean, displayTime?: number } = $props();

    $effect(() => {
        if (!autoClose) return;

        const timer = setTimeout(() => {
            onclose();
        }, displayTime);

        return () => clearTimeout(timer);
    });
</script>

<div class="alert-box" role="alert">
    <div class="alert-content">
        <i class="ti ti-alert-circle" aria-hidden="true"></i>
        <span>{message}</span>
    </div>
    <button class="close-btn" aria-label="Close error" onclick={onclose}>
        &times;
    </button>
</div>

<style>
    .alert-box {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background-color: var(--danger-dim, #ffebee);
        color: var(--danger, #c62828);
        border: 1px solid rgba(226, 75, 74, 0.35);
        padding: 10px 14px;
        border-radius: 6px;
        margin-bottom: 1rem;
        font-size: 12px;
        animation: slideDown 0.2s ease-out;
    }

    .alert-content {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .close-btn {
        background: none;
        border: none;
        color: inherit;
        font-size: 16px;
        cursor: pointer;
        padding: 0 4px;
        opacity: 0.7;
        transition: opacity 0.2s;
    }

    .close-btn:hover {
        opacity: 1;
    }

    @keyframes slideDown {
        from { transform: translateY(-10px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
</style>