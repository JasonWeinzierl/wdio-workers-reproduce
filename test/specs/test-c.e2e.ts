import { expect, driver, $ } from '@wdio/globals'

describe('test-c', () => {
    it('should wait for 5 seconds', async () => {
        console.log('Waiting on test-c for 1 seconds...');

        await driver.pause(1000)

        // Prove something is visible.
        await expect($('android.widget.FrameLayout')).toBeDisplayed()
    })
})

