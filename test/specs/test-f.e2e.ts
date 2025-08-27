import { expect, driver, $ } from '@wdio/globals'

describe('test-f', () => {
    it('should wait for 5 seconds', async () => {
        console.log('Waiting on test-f for 5 seconds...');

        await driver.pause(5000)

        // Prove something is visible.
        await expect($('android.widget.FrameLayout')).toBeDisplayed()
    })
})

