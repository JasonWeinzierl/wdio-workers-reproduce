import { expect, driver, $ } from '@wdio/globals'

describe('test-b', () => {
    it('should wait for 1 seconds', async () => {
        console.log('Waiting on test-b for 1 seconds...');

        await driver.pause(1000)

        // Prove something is visible.
        await expect($('android.widget.FrameLayout')).toBeDisplayed()
    })
})

